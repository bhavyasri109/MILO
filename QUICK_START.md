# 🚀 QUICK START GUIDE - AURA AI Testing

## Step 1: Validate Installation
```bash
cd C:\Users\aaksh\OneDrive\Desktop\Aura-Ai
python validate_features.py
```

**Expected Output:**
```
✅ ALL FEATURES IMPLEMENTED!
🎉 SYSTEM READY FOR TESTING
```

---

## Step 2: Choose Testing Mode

### Option A: Voice-Based Testing (Full Experience)
```bash
python aura-ai.py
```
- Uses your microphone
- Uses text-to-speech
- Full autism support features
- Real-time emotion detection

### Option B: Text-Based Testing (No Voice Needed)
```bash
python test_aura.py
```
- Type commands instead of speaking
- No microphone required
- All features testable
- Perfect for debugging

### Option C: Automated Testing (Fastest)
```bash
python test_aura.py --auto
```
- Runs complete test suite
- No interaction needed
- Validates all features
- ~2 minutes

---

## Step 3: Essential Commands to Try

### First-Time Setup
1. **Start system** → Wait for greeting
2. `"help"` → See all available commands
3. `"what can you do"` → Get feature overview

### Test Autism Support Features
```
"practice conversation"    → Social skills practice
"start routine morning"    → Morning routine guide
"speak slower"             → Adjust speech rate
"quieter"                  → Reduce volume
"explain what you're doing" → System transparency
```

### Test General Features
```
"what time is it"          → Current time
"remind me in 5 minutes to stretch" → Set reminder
"wikipedia python"         → Search Wikipedia
"tell me a joke"           → Random joke
"system report"            → System status
```

### Test Emotion Detection
```
"I'm stressed about work"  → Detects work_stress context
"I feel exhausted"         → Offers break suggestion
"I'm excited about this"   → Recognizes positive state
```

### Privacy & Control
```
"stop analyzing"           → Disable emotion feedback
"enable analysis"          → Re-enable feedback
"generate summary"         → Create caregiver report
```

### Exit
```
"exit"                     → Graceful shutdown with summary
```

---

## Step 4: Verify Key Features

### ✅ Speech & Audio
- [ ] Slower speech than normal (140 BPM)
- [ ] Reduced volume (70%)
- [ ] No sudden alerts or beeps
- [ ] Clear, predictable pacing

### ✅ Autism Support
- [ ] Social practice mode works (5 questions)
- [ ] All 4 routines work (morning, hygiene, study, bedtime)
- [ ] Interactive commands work (repeat, help, skip, exit)
- [ ] Literal, non-judgmental language

### ✅ Privacy & Ethics
- [ ] Ethical disclaimer on startup
- [ ] No emotion labels shown to user
- [ ] Caregiver summary excludes conversation text
- [ ] User can disable/explain any feature

### ✅ Customization
- [ ] Speech rate adjustable
- [ ] Volume adjustable
- [ ] Analysis can be toggled on/off

---

## 🐛 Troubleshooting

### "Module not found" Errors
```bash
pip install -r requirements.txt
```

### No Voice Output
```bash
# Test TTS
python -c "import pyttsx3; e=pyttsx3.init(); e.say('test'); e.runAndWait()"
```

### Microphone Not Working
```bash
# Use text mode instead
python test_aura.py
```

### Commands Not Executing
Check that line 1653 has:
```python
elif "shutdown" in command:  # ✅ Correct (elif)
```
NOT:
```python
if "shutdown" in command:    # ❌ Wrong (blocks other commands)
```

---

## 📚 Full Documentation

- **Complete Test Plan:** `COMPLETE_TEST_GUIDE.md`
- **Feature Validation:** Run `python validate_features.py`
- **Text Testing:** Run `python test_aura.py --help`

---

## 🎯 Quick Test Sequence (2 Minutes)

```bash
python aura-ai.py
```

Then say:
```
1. "hello"
2. "help"
3. "what time is it"
4. "practice conversation" → Answer 1 question → "exit"
5. "start routine morning" → Complete 2 steps
6. "speak slower"
7. "tell me a joke"
8. "generate summary"
9. "exit"
```

**If all work:** ✅ System is ready!

---

## ⚠️ Known Limitations

1. **Python 3.14 Compatibility:**
   - WolframAlpha may not work (known issue)
   - All other features functional

2. **Audio Analysis:**
   - Requires librosa (installed)
   - Works with both PyAudio and sounddevice

3. **Privacy:**
   - All processing is local
   - No data sent to external servers
   - Caregiver summaries exclude conversation text

---

## ✅ Success Criteria

Your system is working correctly if:
- ✅ Greeting plays on startup
- ✅ Commands execute (time, date, jokes work)
- ✅ Social practice mode starts
- ✅ Routines guide through steps
- ✅ Speech adjusts when requested
- ✅ Summary file generates on exit
- ✅ No emotion labels shown to user

---

## 📞 Next Steps

1. **Complete full testing:** Follow `COMPLETE_TEST_GUIDE.md`
2. **Customize settings:** Edit `CONFIG` in `aura-ai.py`
3. **Add routines:** Modify `DAILY_ROUTINES` dictionary
4. **Adjust speech:** Change `slow_speech_rate` and `reduced_volume`

---

**Ready to test? Run:**
```bash
python validate_features.py  # Check everything is ready
python aura-ai.py            # Start full system
```

or

```bash
python test_aura.py          # Text-based testing
```

Good luck! 🎉
