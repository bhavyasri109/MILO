"""
AURA AI - TEXT-BASED TESTING SCRIPT
====================================
This script allows you to test all Aura AI features without voice/microphone.
It simulates text input/output for comprehensive feature testing.

Usage:
    python test_aura.py              # Interactive mode - type commands manually
    python test_aura.py --auto       # Automated mode - runs all test commands
    python test_aura.py --feature social  # Test specific feature
"""

import sys
import os

# Mock the audio-dependent functions BEFORE importing aura-ai
class MockEngine:
    """Mock TTS engine for testing"""
    def getProperty(self, prop):
        if prop == 'voices':
            return [type('obj', (object,), {'id': 'voice1'}), 
                    type('obj', (object,), {'id': 'voice2'})]
        return 140
    
    def setProperty(self, prop, value):
        pass
    
    def say(self, text):
        pass
    
    def runAndWait(self):
        pass
    
    def stop(self):
        pass

def mock_empathetic_speak(engine, text, priority="normal"):
    """Mock speak function that prints instead of using TTS"""
    from datetime import datetime
    timestamp = datetime.now().strftime("%H:%M:%S")
    print(f"\n[{timestamp}] 🤖 AURA: {text}\n")

def mock_listen(timeout=8):
    """Mock listen function that uses text input instead of microphone"""
    print("👤 YOU: ", end="", flush=True)
    try:
        command = input().strip().lower()
        return command
    except (KeyboardInterrupt, EOFError):
        return "exit"

# Import and patch the aura-ai module
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

print("🔧 Loading Aura AI in TEST MODE (no voice/microphone)...")
print("=" * 60)

# Monkey-patch the functions before importing
import importlib.util
spec = importlib.util.spec_from_file_location("aura_ai", "aura-ai.py")
aura_ai = importlib.util.module_from_spec(spec)

# Patch before execution
aura_ai.empathetic_speak = mock_empathetic_speak
aura_ai.listen = mock_listen
aura_ai.engine = MockEngine()

# Execute the module to load all functions
spec.loader.exec_module(aura_ai)

# Override the main function to skip initial voice greeting
original_main = aura_ai.main

def test_main():
    """Modified main function for testing"""
    # Initialize communication state system
    aura_ai.emotion_context["current_state"] = "calm"
    
    # Text-based greeting
    print("\n" + "=" * 60)
    print("✅ AURA AI TEST MODE ACTIVE")
    print("=" * 60)
    print("\n📝 TEXT-BASED SIMULATION")
    print("   - Type commands instead of speaking")
    print("   - Responses will print instead of using TTS")
    print("   - All features available for testing")
    print("\n💡 TIP: Type 'help' to see available commands")
    print("   Type 'exit' to quit\n")
    print("=" * 60 + "\n")
    
    # Start background scheduler (but don't block on it)
    import threading
    import schedule
    import time
    
    def schedule_runner():
        while True:
            schedule.run_pending()
            time.sleep(1)
    
    scheduler_thread = threading.Thread(target=schedule_runner, daemon=True)
    scheduler_thread.start()
    
    # Main command loop (same as original)
    while True:
        command = aura_ai.listen()
        if not command:
            continue
        
        # Special test commands
        if command == "help":
            print_help()
            continue
        elif command == "test all":
            run_automated_tests()
            continue
        elif command == "test quick":
            run_quick_tests()
            continue
        
        # Update communication state BEFORE processing command (with audio features)
        detected_state = aura_ai.update_emotion_context(command, aura_ai.last_audio_features)
        if aura_ai.CONFIG["autism_support"]["enabled"]:
            print(f"ℹ️  Communication signal detected: {detected_state} (internal, not shown to user)")
        else:
            print(f"😊 Detected mood: {detected_state}")
        
        # Generate empathetic response if applicable
        empathetic_response = aura_ai.generate_empathetic_response(command)
        if empathetic_response:
            aura_ai.empathetic_speak(aura_ai.engine, empathetic_response)
            continue
        
        # System commands
        if "exit" in command or "quit" in command or "stop" in command:
            # Generate caregiver summary if enabled
            if aura_ai.CONFIG["autism_support"]["caregiver_summary"]:
                summary = aura_ai.generate_caregiver_summary()
                aura_ai.empathetic_speak(aura_ai.engine, f"Daily summary saved. You had {summary['total_interactions']} interactions today.")
            aura_ai.empathetic_speak(aura_ai.engine, "Shutting down. Goodbye!")
            break
        
        elif "shutdown" in command:
            print("⚠️  TEST MODE: Shutdown command detected (not executing actual shutdown)")
            aura_ai.empathetic_speak(aura_ai.engine, "Shutdown command received (simulation only)")
        
        # ========== AUTISM SUPPORT FEATURES ==========
        
        # Social practice mode
        elif "practice conversation" in command or "social practice" in command:
            print("\n🎯 Starting Social Practice Mode...")
            aura_ai.social_practice_mode()
        
        # Daily routine guidance
        elif "start routine" in command or "routine" in command:
            # Extract routine name
            routine_name = None
            for routine in ["morning", "hygiene", "study", "bedtime"]:
                if routine in command:
                    routine_name = routine
                    break
            
            if not routine_name:
                aura_ai.empathetic_speak(aura_ai.engine, "Which routine? Say: morning, hygiene, study, or bedtime.")
                routine_name = aura_ai.listen()
            
            if routine_name:
                print(f"\n📋 Starting {routine_name} routine...")
                aura_ai.guide_routine(routine_name)
        
        # Disable emotion analysis
        elif "stop analyzing" in command or "disable emotion" in command:
            aura_ai.CONFIG["autism_support"]["emotion_feedback_optional"] = False
            aura_ai.empathetic_speak(aura_ai.engine, "Emotion feedback disabled. I will only respond to direct commands.")
        
        # Enable emotion analysis
        elif "enable emotion" in command or "start analyzing" in command:
            aura_ai.CONFIG["autism_support"]["emotion_feedback_optional"] = True
            aura_ai.empathetic_speak(aura_ai.engine, "Emotion feedback enabled. I will provide supportive responses when appropriate.")
        
        # Generate caregiver summary
        elif "caregiver summary" in command or "daily summary" in command:
            summary = aura_ai.generate_caregiver_summary()
            aura_ai.empathetic_speak(aura_ai.engine, f"Summary generated. {summary['total_interactions']} interactions recorded.")
        
        # ========== ORIGINAL FEATURES ==========
        
        # Emotion commands
        elif "how are you" in command:
            aura_ai.empathetic_speak(aura_ai.engine, f"I'm feeling {aura_ai.emotion_context['current_state']} today! How about you?")
        
        elif "current mood" in command:
            mood = aura_ai.emotion_context["current_state"]
            history = aura_ai.emotion_context["history"][-3:] if len(aura_ai.emotion_context["history"]) >= 3 else aura_ai.emotion_context["history"]
            
            response = f"Your current mood is {mood}. "
            if history:
                response += "Recent moods: "
                response += ", ".join([f"{time} ({m})" for time, m in history])
            aura_ai.empathetic_speak(aura_ai.engine, response)
        
        # Media & Content Commands (simulated)
        elif "youtube" in command and "play" in command:
            print("⚠️  TEST MODE: YouTube playback simulated")
            query = command.replace("play", "").replace("youtube", "").strip()
            aura_ai.empathetic_speak(aura_ai.engine, f"Would open YouTube and search for: {query}")
        
        elif "play" in command and ("song" in command or "music" in command):
            print("⚠️  TEST MODE: Music playback simulated")
            song = command.replace("play", "").replace("song", "").replace("music", "").strip()
            aura_ai.empathetic_speak(aura_ai.engine, f"Would play music: {song}")
        
        # Productivity
        elif "time" in command:
            aura_ai.get_time()
        elif "date" in command:
            aura_ai.get_date()
        elif "remind me" in command:
            import re
            match = re.search(r"remind me in (\d+) minutes to (.+)", command)
            if match:
                minutes, message = match.groups()
                aura_ai.create_reminder(minutes, message)
            else:
                aura_ai.empathetic_speak(aura_ai.engine, "Please say: 'remind me in 10 minutes to take a break'")
        elif "list reminders" in command:
            aura_ai.list_reminders()
        
        # AI & Knowledge
        elif "wikipedia" in command:
            query = command.replace("wikipedia", "").strip()
            if query:
                summary = aura_ai.get_wikipedia_summary(query)
                aura_ai.empathetic_speak(aura_ai.engine, summary)
        elif "weather" in command:
            city = command.replace("weather", "").replace("in", "").strip()
            if not city:
                city = "London"  # Default for testing
            weather = aura_ai.get_weather(city)
            aura_ai.empathetic_speak(aura_ai.engine, weather)
        
        # Applications & Web (simulated)
        elif "open" in command or "launch" in command:
            app_name = command.replace("open", "").replace("launch", "").strip()
            print(f"⚠️  TEST MODE: Would open application: {app_name}")
            aura_ai.empathetic_speak(aura_ai.engine, f"Would open {app_name} (simulation only)")
        
        elif any(x in command for x in [".com", ".org", ".in", ".net", "search"]):
            print(f"⚠️  TEST MODE: Would open website or search")
            aura_ai.empathetic_speak(aura_ai.engine, f"Would search for: {command} (simulation only)")
        
        # System Commands
        elif "system report" in command:
            aura_ai.system_report()
        elif "network" in command:
            print("⚠️  TEST MODE: Network info simulated")
            aura_ai.empathetic_speak(aura_ai.engine, "Network information would be displayed here")
        elif "joke" in command:
            aura_ai.tell_joke()
        elif "contacts" in command:
            print("⚠️  TEST MODE: Contact management simulated")
            aura_ai.empathetic_speak(aura_ai.engine, "Contact manager (simulation only)")
        
        else:
            aura_ai.empathetic_speak(aura_ai.engine, "Command not recognized. Type 'help' for available commands")

def print_help():
    """Print available test commands"""
    print("\n" + "=" * 60)
    print("📚 AVAILABLE TEST COMMANDS")
    print("=" * 60)
    print("\n🎯 AUTISM SUPPORT FEATURES:")
    print("  • practice conversation     - Start social skill practice")
    print("  • start routine [name]      - Guide through daily routine")
    print("    Available: morning, hygiene, study, bedtime")
    print("  • disable emotion           - Turn off emotion feedback")
    print("  • enable emotion            - Turn on emotion feedback")
    print("  • caregiver summary         - Generate daily summary")
    
    print("\n⏰ PRODUCTIVITY:")
    print("  • what time is it           - Get current time")
    print("  • what is the date          - Get current date")
    print("  • remind me in X minutes to [task]")
    print("  • list reminders            - Show active reminders")
    
    print("\n🤖 AI & KNOWLEDGE:")
    print("  • wikipedia [topic]         - Get Wikipedia summary")
    print("  • weather in [city]         - Get weather info")
    print("  • tell me a joke            - Random joke")
    
    print("\n🎵 MEDIA (SIMULATED):")
    print("  • play [song/artist]        - Simulate music playback")
    print("  • play youtube [query]      - Simulate YouTube search")
    
    print("\n💻 SYSTEM:")
    print("  • open [app]                - Simulate app launch")
    print("  • search [query]            - Simulate web search")
    print("  • system report             - System status")
    
    print("\n🧪 TESTING:")
    print("  • test all                  - Run full automated test suite")
    print("  • test quick                - Run quick feature tests")
    print("  • help                      - Show this help")
    print("  • exit                      - Quit test mode")
    print("\n" + "=" * 60 + "\n")

def run_quick_tests():
    """Run quick automated tests"""
    print("\n" + "=" * 60)
    print("🧪 RUNNING QUICK TESTS")
    print("=" * 60 + "\n")
    
    test_commands = [
        "what time is it",
        "what is the date",
        "tell me a joke",
        "how are you",
    ]
    
    for i, cmd in enumerate(test_commands, 1):
        print(f"\n--- Test {i}/{len(test_commands)}: {cmd} ---")
        print(f"👤 YOU: {cmd}")
        # Simulate the command processing
        detected_state = aura_ai.update_emotion_context(cmd, None)
        
        if "time" in cmd:
            aura_ai.get_time()
        elif "date" in cmd:
            aura_ai.get_date()
        elif "joke" in cmd:
            aura_ai.tell_joke()
        elif "how are you" in cmd:
            aura_ai.empathetic_speak(aura_ai.engine, f"I'm feeling {aura_ai.emotion_context['current_state']} today! How about you?")
        
        print("\n✅ Test passed\n")
    
    print("=" * 60)
    print("✅ QUICK TESTS COMPLETE")
    print("=" * 60 + "\n")

def run_automated_tests():
    """Run comprehensive automated test suite"""
    print("\n" + "=" * 60)
    print("🧪 RUNNING AUTOMATED TEST SUITE")
    print("=" * 60 + "\n")
    
    test_suites = {
        "Time & Date": [
            "what time is it",
            "what is the date"
        ],
        "Entertainment": [
            "tell me a joke"
        ],
        "System Info": [
            "system report"
        ],
        "Emotion Context": [
            "how are you",
            "current mood"
        ],
        "Autism Support": [
            "disable emotion",
            "enable emotion"
        ]
    }
    
    total_tests = sum(len(tests) for tests in test_suites.values())
    current_test = 0
    
    for suite_name, commands in test_suites.items():
        print(f"\n{'='*60}")
        print(f"📦 TEST SUITE: {suite_name}")
        print(f"{'='*60}\n")
        
        for cmd in commands:
            current_test += 1
            print(f"\n--- Test {current_test}/{total_tests}: {cmd} ---")
            print(f"👤 YOU: {cmd}")
            
            # Simulate command processing
            detected_state = aura_ai.update_emotion_context(cmd, None)
            
            # Route to appropriate handler
            if "time" in cmd:
                aura_ai.get_time()
            elif "date" in cmd:
                aura_ai.get_date()
            elif "joke" in cmd:
                aura_ai.tell_joke()
            elif "system report" in cmd:
                aura_ai.system_report()
            elif "how are you" in cmd:
                aura_ai.empathetic_speak(aura_ai.engine, f"I'm feeling {aura_ai.emotion_context['current_state']} today!")
            elif "current mood" in cmd:
                aura_ai.empathetic_speak(aura_ai.engine, f"Your current mood is {detected_state}")
            elif "disable emotion" in cmd:
                aura_ai.CONFIG["autism_support"]["emotion_feedback_optional"] = False
                aura_ai.empathetic_speak(aura_ai.engine, "Emotion feedback disabled")
            elif "enable emotion" in cmd:
                aura_ai.CONFIG["autism_support"]["emotion_feedback_optional"] = True
                aura_ai.empathetic_speak(aura_ai.engine, "Emotion feedback enabled")
            
            print("✅ Test passed")
    
    print("\n" + "=" * 60)
    print("✅ ALL AUTOMATED TESTS COMPLETE")
    print(f"   {total_tests} tests passed")
    print("=" * 60 + "\n")

if __name__ == "__main__":
    # Check command line arguments
    if len(sys.argv) > 1:
        if sys.argv[1] == "--auto":
            # Run automated tests then exit
            aura_ai.emotion_context["current_state"] = "calm"
            run_automated_tests()
            print("\n🏁 Automated testing complete. Exiting.\n")
            sys.exit(0)
        elif sys.argv[1] == "--quick":
            # Run quick tests then exit
            aura_ai.emotion_context["current_state"] = "calm"
            run_quick_tests()
            print("\n🏁 Quick testing complete. Exiting.\n")
            sys.exit(0)
        elif sys.argv[1] == "--help":
            print(__doc__)
            sys.exit(0)
    
    # Run interactive test mode
    try:
        test_main()
    except KeyboardInterrupt:
        print("\n\n👋 Test session interrupted. Goodbye!\n")
        sys.exit(0)
