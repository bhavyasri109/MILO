# AURA AI - COMPLETE TESTING GUIDE
## Autism Support Features Validation

**Test Date:** _____________  
**Tested By:** _____________  
**Python Version:** 3.14  
**Status:** ⬜ PASS / ⬜ FAIL

---

## 🎯 PRE-TEST SETUP

### Start the System
```bash
cd C:\Users\aaksh\OneDrive\Desktop\Aura-Ai
python aura-ai.py
```

### OR Use Text-Based Testing
```bash
python test_aura.py              # Interactive mode
python test_aura.py --auto       # Automated tests
python test_aura.py --quick      # Quick validation
```

---

## ✅ PHASE 1: Initial Greeting & Ethical Disclaimer

### Expected Behavior
- ✅ Slow, clear speech (140 BPM vs 170 BPM default)
- ✅ Reduced volume (70% vs 100%)
- ✅ Ethical disclaimer about being a learning tool

### What You'll Hear
```
"Hello. I am your support assistant. I am here to help you 
communicate, practice conversations, and manage daily tasks."

"Important. I am a learning tool only. I do not diagnose or 
replace therapy. You can turn off any feature at any time."

"How can I help you today? You can say: practice conversation, 
start routine, set reminder, or ask a question."
```

### Test Commands
| Command | Expected Response |
|---------|------------------|
| `Hello` | Calm, supportive greeting |
| `What can you do?` | Lists available features |

**Status:** ⬜ PASS / ⬜ FAIL  
**Notes:** _________________________________

---

## ✅ PHASE 2: Social Skills Practice Mode

### Test Command
```
YOU: "Practice conversation"
or
YOU: "Start social practice"
```

### Expected Flow
```
AI: "Starting conversation practice mode. This is a safe space 
     to practice talking. You can stop anytime by saying exit."

AI: "Practice question 1 of 5."
AI: "What is your favorite activity?"

[Waiting for your response...]

YOU: "I like reading books"

AI: "Thank you for sharing. That was a clear response."
AI: "Now I will ask a follow-up question."
AI: "Can you tell me more about that?"

YOU: "I enjoy fantasy novels"

AI: "Good. You answered the follow-up question."

[Continues through all 5 questions]

AI: "Practice session complete. You responded X times. Good work."
```

### Test Variations

| Scenario | Your Action | Expected AI Response |
|----------|-------------|---------------------|
| No response | _(silence)_ | "I didn't hear a response. That's okay. Would you like to try again or skip?" |
| Repeat request | `"repeat"` | Repeats the current question |
| Exit early | `"exit"` | "Stopping practice mode." |
| Skip question | `"skip"` | Moves to next question |

### What Gets Tracked
- ✅ Number of responses
- ✅ Number of conversation turns
- ✅ Statistics saved for caregiver summary

**Status:** ⬜ PASS / ⬜ FAIL  
**Notes:** _________________________________

---

## ✅ PHASE 3: Daily Routine Guidance

### Test 1: Morning Routine
```
YOU: "Start routine morning"
or
YOU: "Guide morning routine"
```

**Expected Flow:**
```
AI: "Starting morning routine. There are 4 steps. 
     I will guide you through each one."

AI: "Step 1 of 4: Wake up"
AI: "Say done when you finish this step, or say repeat to hear it again."

YOU: "done"

AI: "Good. Moving to the next step."

AI: "Step 2 of 4: Brush teeth"
[continues through all steps]

AI: "Morning routine complete. You finished all 4 steps. Well done."
```

**Steps:** Wake up → Brush teeth → Get dressed → Eat breakfast

### Test 2: Hygiene Routine
```
YOU: "Start routine hygiene"
```
**Steps:** Wash hands → Brush teeth → Take shower → Change clothes

### Test 3: Study Routine
```
YOU: "Start routine study"
```
**Steps:** Gather materials → Review schedule → Start first task → Take break every 25 minutes

### Test 4: Bedtime Routine
```
YOU: "Start routine bedtime"
```
**Steps:** Put away items → Brush teeth → Change into pajamas → Set alarm

### Interactive Commands During Routines

| Command | Expected Behavior |
|---------|------------------|
| `"repeat"` | AI repeats current step |
| `"help"` | "This step is: [description]. Take your time. Say done when you finish." |
| `"skip"` | "Skipping this step." |
| _(silence for 30s)_ | "I'm still waiting. Say done when ready, or say help if you need support." |
| `"exit"` | "Stopping routine guidance." |

**Status:** ⬜ PASS / ⬜ FAIL  
**Notes:** _________________________________

---

## ✅ PHASE 4: Communication Pattern Analysis (Emotion Detection)

### Test 1: Stressed State
```
YOU: "I have so much work and the deadline is tomorrow"
```

**Expected Console Output:**
```
🔍 Context Detected: WORK_STRESS (confidence: 6)
📊 Top Emotions: stressed:12, anxious:7, tired:2
📝 Topic: work_stress
ℹ️  Communication signal detected: stressed (internal, not shown to user)
```

**Expected Response:** _(Only if "stressed" is explicitly in your command)_
```
AI: "This task seems challenging. Should we break it into smaller steps?"
```

### Test 2: Happy State
```
YOU: "I just finished my project and it went great!"
```

**Expected Output:**
```
🔍 Context Detected: ACHIEVEMENT (confidence: 4)
📊 Top Emotions: happy:5, excited:4, curious:0
📝 Topic: achievement
ℹ️  Communication signal detected: happy
```

### Test 3: Anxious State
```
YOU: "I'm worried about the presentation tomorrow"
```

**Expected Output:**
```
📊 Top Emotions: anxious:8, stressed:4, curious:0
ℹ️  Communication signal detected: anxious
```

### Test 4: Confused State
```
YOU: "I don't understand how this works"
```

**Expected Output:**
```
📊 Top Emotions: confused:6, curious:2, anxious:1
ℹ️  Communication signal detected: confused
```

### Test 5: Tired State
```
YOU: "I'm so exhausted and drained"
```

**Expected Output:**
```
📊 Top Emotions: tired:8, sad:4, stressed:0
ℹ️  Communication signal detected: tired
```

**Expected Response:**
```
AI: "You sound exhausted. How about some relaxing music or a break reminder?"
```

**Status:** ⬜ PASS / ⬜ FAIL  
**Notes:** _________________________________

---

## ✅ PHASE 5: Sensory-Safe Adjustments

### Test 1: Speech Rate Control

| Command | Expected Behavior |
|---------|------------------|
| `"Speak slower"` | Speech rate decreases (e.g., 140 → 130 BPM)<br>AI: "Speaking slower now." |
| `"Speak faster"` | Speech rate increases (e.g., 140 → 150 BPM)<br>AI: "Speaking faster now." |
| `"Slow down"` | Same as "speak slower" |
| `"Speed up"` | Same as "speak faster" |

### Test 2: Volume Control

| Command | Expected Behavior |
|---------|------------------|
| `"Quieter"` | Volume decreases (0.7 → 0.6)<br>AI: "Volume reduced." |
| `"Louder"` | Volume increases (0.7 → 0.8)<br>AI: "Volume increased." |
| `"Lower volume"` | Same as "quieter" |
| `"Increase volume"` | Same as "louder" |

**Status:** ⬜ PASS / ⬜ FAIL  
**Notes:** _________________________________

---

## ✅ PHASE 6: Transparency & Explainability

### Test Commands
```
YOU: "Explain what you're doing"
or
YOU: "What are you doing?"
or
YOU: "How does this work?"
```

**Expected Response:**
```
AI: "I listen to your words and voice to understand how to help you better. 
     I use patterns in your speech to adjust how I respond. 
     This is not diagnosis. You can ask me to stop analyzing 
     your voice at any time."
```

### Privacy Controls

| Command | Expected Response |
|---------|------------------|
| `"Stop analyzing"` | "I will stop analyzing your communication patterns. I will only respond to your direct requests." |
| `"Disable emotion"` | Same as above |
| `"Enable analysis"` | "Communication pattern analysis enabled. I will offer suggestions based on how you sound." |
| `"Enable emotion"` | Same as above |

**Status:** ⬜ PASS / ⬜ FAIL  
**Notes:** _________________________________

---

## ✅ PHASE 7: General Assistant Features

### Time & Date
| Command | Expected Response |
|---------|------------------|
| `"What time is it?"` | "The current time is [HH:MM AM/PM]" |
| `"What is the date?"` | "Today is [Day, Month DD, YYYY]" |

### Reminders
| Command | Expected Response |
|---------|------------------|
| `"Remind me in 5 minutes to take a break"` | "Reminder set for 5 minutes from now: 'take a break'" |
| `"List reminders"` | Shows all active reminders |

### Wikipedia
```
YOU: "Wikipedia Python programming"
AI: "According to Wikipedia: [2-sentence summary]"
```

### System Info
| Command | Expected Response |
|---------|------------------|
| `"System report"` | CPU, memory, disk, power status |
| `"Network info"` | Hostname, IPs, interfaces |

### Applications (Simulated in Test Mode)
```
YOU: "Open notepad"
AI: "Opening notepad"
[Application launches]
```

### Music (Simulated in Test Mode)
```
YOU: "Play Happy by Pharrell Williams"
AI: "Playing Happy by Pharrell Williams on YouTube"
```

### Jokes
```
YOU: "Tell me a joke"
AI: [Random programming joke from pyjokes]
```

**Status:** ⬜ PASS / ⬜ FAIL  
**Notes:** _________________________________

---

## ✅ PHASE 8: Caregiver Summary Generation

### Test Command
```
YOU: "Generate summary"
or
YOU: "Daily summary"
or
YOU: "Caregiver report"
```

**Expected Response:**
```
AI: "Summary created. You had X interactions today. File saved."
```

### Check Generated File
```powershell
notepad caregiver_summary_2026-01-30.json
```

**Expected JSON Structure:**
```json
{
  "date": "2026-01-30",
  "total_interactions": 15,
  "topics_discussed": [
    "general",
    "work_stress",
    "achievement"
  ],
  "routines_completed": {
    "morning_1": "08:30",
    "morning_2": "08:32",
    "morning_3": "08:34",
    "morning_4": "08:36"
  },
  "social_practice": {
    "turns": 10,
    "questions_asked": 0,
    "responses": 5
  },
  "system_note": "This is a support tool summary only. Not a clinical assessment."
}
```

### Privacy Verification
✅ **SHOULD Include:**
- Interaction counts
- Routine completion times
- General topic categories
- Practice statistics

❌ **SHOULD NOT Include:**
- Specific conversation text
- Raw emotion labels
- Personal details
- Voice analysis data

**Status:** ⬜ PASS / ⬜ FAIL  
**Notes:** _________________________________

---

## ✅ PHASE 9: Error Handling & Edge Cases

### Test 1: No Audio Input
```
[Don't speak for 8 seconds]
```
**Expected:** Returns empty string, AI continues listening

### Test 2: Unclear Speech
```
[Mumble or speak very quietly]
```
**Expected:** AI continues or asks to repeat

### Test 3: Unknown Command
```
YOU: "blahblahblah"
```
**Expected:**
```
AI: "Command not recognized. Try 'help' for options"
```

### Test 4: Exit Commands
```
YOU: "exit"
or
YOU: "quit"
or
YOU: "goodbye"
```

**Expected:**
```
AI: "Summary created. You had X interactions today. File saved."
AI: "Shutting down. Goodbye!"
[System exits]
```

**Status:** ⬜ PASS / ⬜ FAIL  
**Notes:** _________________________________

---

## ✅ PHASE 10: Complete Sequential Test Flow

Run these commands in exact order to test all features:

```
1. [Start system] → Wait for greeting
2. "Hello" → Verify calm greeting
3. "What can you do?" → Verify feature list
4. "Practice conversation" → Complete 1-2 questions, then "exit"
5. "Start routine morning" → Complete all 4 steps
6. "I'm feeling stressed about work" → Verify pattern detection
7. "Speak slower" → Verify speech rate change
8. "Quieter" → Verify volume change
9. "Explain what you're doing" → Verify transparency
10. "Stop analyzing" → Disable emotion feedback
11. "What time is it?" → Verify time response
12. "Remind me in 2 minutes to stretch" → Verify reminder
13. "Wikipedia Python" → Verify search
14. "Tell me a joke" → Verify joke
15. "Generate summary" → Verify file creation
16. "Exit" → Verify graceful shutdown
```

**Status:** ⬜ PASS / ⬜ FAIL  
**Notes:** _________________________________

---

## 📋 FINAL VALIDATION CHECKLIST

### Speech & Audio
- ⬜ Slow speech rate (140 BPM) vs normal (170 BPM)
- ⬜ Reduced volume (0.7) vs normal (1.0)
- ⬜ No sudden beeps or alerts
- ⬜ Clear, predictable pacing

### Language & Communication
- ⬜ Literal language (no idioms like "piece of cake")
- ⬜ Supportive coaching tone (not diagnostic)
- ⬜ No emotion labels shown to user (internal only)
- ⬜ Consent requested before analysis

### Autism Support Features
- ⬜ Social practice mode works
- ⬜ Social practice tracks statistics
- ⬜ All 4 routines work (morning, hygiene, study, bedtime)
- ⬜ Routine guidance completes all steps
- ⬜ Interactive commands work (repeat, help, skip, exit)

### Communication Analysis
- ⬜ Pattern analysis shows console output
- ⬜ Context detection works (work_stress, achievement, etc.)
- ⬜ Audio features extracted (pitch, energy, tempo)
- ⬜ Analysis can be disabled/enabled

### Customization
- ⬜ Speech rate adjustable
- ⬜ Volume adjustable
- ⬜ Settings persist during session

### Privacy & Ethics
- ⬜ Ethical disclaimer on startup
- ⬜ Caregiver summary file generated
- ⬜ Privacy preserved (no conversation text in summary)
- ⬜ User can explain/disable features

### General Features
- ⬜ Time/date commands work
- ⬜ Reminders work
- ⬜ Wikipedia search works
- ⬜ System info commands work
- ⬜ Application launching works (or simulated)
- ⬜ Exit commands work gracefully

---

## 🐛 TROUBLESHOOTING

### If Speech Recognition Fails
```bash
# Test with sounddevice fallback
pip install sounddevice soundfile

# Verify microphone access
python -c "import sounddevice as sd; print(sd.query_devices())"
```

### If Audio Feature Extraction Fails
```bash
# Install/update librosa
pip install librosa --upgrade

# Test extraction
python -c "import librosa; print(librosa.__version__)"
```

### If TTS Doesn't Work
```bash
# Test pyttsx3
python -c "import pyttsx3; e=pyttsx3.init(); e.say('test'); e.runAndWait()"

# Windows: Check SAPI5 voices
python -c "import pyttsx3; e=pyttsx3.init('sapi5'); print(e.getProperty('voices'))"
```

### If Commands Don't Execute
- ✅ Verify main loop has all elif branches (no missing `elif`)
- ✅ Check line 1653: should be `elif "shutdown"` not `if "shutdown"`
- ✅ Verify no early `continue` statements blocking commands

---

## 📊 TEST RESULTS SUMMARY

**Total Tests Run:** _______  
**Tests Passed:** _______  
**Tests Failed:** _______  
**Pass Rate:** _______%

**Critical Issues Found:**
1. _________________________________
2. _________________________________
3. _________________________________

**Recommendations:**
1. _________________________________
2. _________________________________
3. _________________________________

**Overall Status:** ⬜ READY FOR USE / ⬜ NEEDS FIXES

---

**Tester Signature:** _______________  
**Date Completed:** _______________
