import { useState } from 'react';
import { CheckCircle2, Circle, ChevronRight, Star, ArrowLeft } from 'lucide-react';

const initialRoutines = [
    {
        id: 1,
        title: "Morning Routine",
        time: "8:00 AM",
        completed: false,
        steps: [
            "Wake up and stretch",
            "Make the bed",
            "Brush teeth",
            "Wash face",
            "Get dressed",
            "Eat breakfast"
        ]
    },
    {
        id: 2,
        title: "After School",
        time: "3:30 PM",
        completed: false,
        steps: [
            "Wash hands",
            "Have a snack",
            "Do homework",
            "Play time"
        ]
    },
    {
        id: 3,
        title: "Night Routine",
        time: "8:30 PM",
        completed: false,
        steps: [
            "Put on pajamas",
            "Brush teeth",
            "Read a book",
            "Lights out"
        ]
    }
];

export default function RoutineManager() {
    const [routines, setRoutines] = useState(initialRoutines);
    const [activeRoutine, setActiveRoutine] = useState(null);
    const [currentStepIndex, setCurrentStepIndex] = useState(0);
    const [points, setPoints] = useState(0);

    const toggleRoutine = (id) => {
        setRoutines(routines.map(r => {
            if (r.id === id) {
                const newCompleted = !r.completed;
                if (newCompleted) setPoints(p => p + 10);
                else setPoints(p => Math.max(0, p - 10));
                return { ...r, completed: newCompleted };
            }
            return r;
        }));
    };

    const startRoutine = (routine) => {
        setActiveRoutine(routine);
        setCurrentStepIndex(0);
    };

    const nextStep = () => {
        if (currentStepIndex < activeRoutine.steps.length - 1) {
            setCurrentStepIndex(currentStepIndex + 1);
        } else {
            // Routine complete via step-by-step
            if (!activeRoutine.completed) {
                toggleRoutine(activeRoutine.id);
            }
            setActiveRoutine(null);
        }
    };

    const closeStepView = () => {
        setActiveRoutine(null);
    };

    if (activeRoutine) {
        const progress = ((currentStepIndex + 1) / activeRoutine.steps.length) * 100;

        return (
            <div className="bg-card border rounded-xl shadow-lg overflow-hidden max-w-2xl mx-auto h-[500px] flex flex-col">
                <div className="bg-primary text-primary-foreground p-6 flex items-center justify-between">
                    <button onClick={closeStepView} className="hover:bg-primary/80 p-2 rounded-full">
                        <ArrowLeft className="w-6 h-6" />
                    </button>
                    <h2 className="text-xl font-bold">{activeRoutine.title}</h2>
                    <div className="w-8" />
                </div>

                <div className="flex-1 p-8 flex flex-col items-center justify-center text-center space-y-8">
                    <div className="text-sm text-muted-foreground uppercase tracking-widest font-semibold">
                        Step {currentStepIndex + 1} of {activeRoutine.steps.length}
                    </div>

                    <h3 className="text-3xl font-bold">{activeRoutine.steps[currentStepIndex]}</h3>

                    <div className="w-full max-w-xs bg-secondary rounded-full h-4 overflow-hidden">
                        <div
                            className="bg-primary h-full transition-all duration-500 ease-out"
                            style={{ width: `${progress}%` }}
                        />
                    </div>

                    <button
                        onClick={nextStep}
                        className="w-full max-w-sm py-4 bg-primary text-primary-foreground rounded-xl text-lg font-bold hover:bg-primary/90 transition-transform active:scale-95 shadow-md flex items-center justify-center gap-2"
                    >
                        {currentStepIndex === activeRoutine.steps.length - 1 ? (
                            <>Finish Routine <CheckCircle2 className="w-6 h-6" /></>
                        ) : (
                            <>Next Step <ChevronRight className="w-6 h-6" /></>
                        )}
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-card border rounded-xl p-6 shadow-sm w-full max-w-4xl mx-auto">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold">Daily Schedule</h2>
                <div className="bg-yellow-100 text-yellow-700 px-4 py-2 rounded-full font-bold flex items-center gap-2">
                    <Star className="w-5 h-5 fill-current" />
                    <span>{points} Points</span>
                </div>
            </div>

            <div className="space-y-4">
                {routines.map((routine) => (
                    <div
                        key={routine.id}
                        className={`flex items-center justify-between p-4 rounded-xl border transition-all ${routine.completed ? 'bg-green-50/50 border-green-200' : 'bg-background hover:border-primary/50'
                            }`}
                    >
                        <div className="flex items-center gap-4">
                            <button
                                onClick={() => toggleRoutine(routine.id)}
                                className={`p-1 rounded-full transition-colors ${routine.completed ? 'text-green-500' : 'text-muted-foreground hover:text-primary'
                                    }`}
                            >
                                {routine.completed ? <CheckCircle2 className="w-8 h-8" /> : <Circle className="w-8 h-8" />}
                            </button>
                            <div>
                                <h3 className={`font-semibold text-lg ${routine.completed ? 'line-through text-muted-foreground' : ''}`}>
                                    {routine.title}
                                </h3>
                                <p className="text-sm text-muted-foreground">{routine.time}</p>
                            </div>
                        </div>

                        <button
                            onClick={() => startRoutine(routine)}
                            disabled={routine.completed}
                            className="px-4 py-2 text-sm font-medium text-primary hover:bg-secondary rounded-lg transition-colors disabled:opacity-50 disabled:pointer-events-none"
                        >
                            Start Guide
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}
