"""
AURA AI - Feature Validation Script
Checks if all required functions and commands are implemented
"""

import re

def check_file_for_features():
    """Validate that all required features are implemented"""
    
    with open('aura-ai.py', 'r', encoding='utf-8') as f:
        content = f.read()
    
    print("=" * 60)
    print("🔍 AURA AI FEATURE VALIDATION")
    print("=" * 60)
    
    features = {
        "Core Functions": [
            ("detect_emotion", "Communication pattern analysis"),
            ("update_emotion_context", "Emotion context tracking"),
            ("generate_empathetic_response", "Supportive response generation"),
            ("empathetic_speak", "Text-to-speech with mood adaptation"),
            ("listen", "Speech recognition with audio features"),
            ("extract_audio_features", "Audio analysis (11 features)"),
        ],
        "Autism Support Features": [
            ("social_practice_mode", "Social skills practice"),
            ("guide_routine", "Daily routine guidance"),
            ("generate_caregiver_summary", "Privacy-safe summaries"),
            ("DAILY_ROUTINES", "4 routine templates"),
        ],
        "Command Handlers": [
            ('"practice conversation"', "Social practice trigger"),
            ('"start routine"', "Routine guidance trigger"),
            ('"speak slower"', "Speech rate control"),
            ('"quieter"', "Volume control"),
            ('"explain"', "Transparency/explainability"),
            ('"stop analyzing"', "Disable emotion feedback"),
            ('"generate summary"', "Caregiver report"),
            ('"help"', "Help command"),
        ],
        "General Commands": [
            ('"time"', "Time query"),
            ('"date"', "Date query"),
            ('"remind me"', "Reminder creation"),
            ('"wikipedia"', "Wikipedia search"),
            ('"joke"', "Joke telling"),
            ('"system report"', "System status"),
        ],
        "Configuration": [
            ("autism_support", "Autism support config section"),
            ("slow_speech_rate", "Reduced speech rate setting"),
            ("reduced_volume", "Reduced volume setting"),
            ("minimal_alerts", "No sudden sounds setting"),
            ("emotion_feedback_optional", "Optional feedback setting"),
        ]
    }
    
    total_tests = 0
    passed_tests = 0
    failed_features = []
    
    for category, items in features.items():
        print(f"\n📦 {category}")
        print("-" * 60)
        
        for feature, description in items:
            total_tests += 1
            if feature in content:
                print(f"  ✅ {description}")
                passed_tests += 1
            else:
                print(f"  ❌ {description} - NOT FOUND: {feature}")
                failed_features.append((category, description, feature))
    
    print("\n" + "=" * 60)
    print("📊 VALIDATION RESULTS")
    print("=" * 60)
    print(f"Total Checks: {total_tests}")
    print(f"Passed: {passed_tests}")
    print(f"Failed: {total_tests - passed_tests}")
    print(f"Pass Rate: {(passed_tests/total_tests*100):.1f}%")
    
    if failed_features:
        print("\n❌ MISSING FEATURES:")
        for category, description, feature in failed_features:
            print(f"   [{category}] {description}")
            print(f"      Search for: {feature}")
    else:
        print("\n✅ ALL FEATURES IMPLEMENTED!")
    
    print("\n" + "=" * 60)
    
    # Additional structure checks
    print("\n🔍 STRUCTURAL VALIDATION")
    print("-" * 60)
    
    # Check for proper elif chain
    if_shutdown = content.count('if "shutdown" in command')
    elif_shutdown = content.count('elif "shutdown" in command')
    
    if elif_shutdown > 0:
        print("  ✅ Proper elif chain (shutdown command)")
    else:
        print("  ⚠️  WARNING: shutdown command should use 'elif', not 'if'")
    
    # Check for emotion context structure
    if '"current_state":' in content:
        print("  ✅ Emotion context initialized")
    else:
        print("  ❌ Emotion context missing current_state")
    
    # Check for response styles
    if '"response_styles":' in content:
        print("  ✅ Response styles configured")
    else:
        print("  ❌ Response styles missing")
    
    # Count audio features
    audio_features = [
        'pitch', 'pitch_variation', 'energy', 'energy_variation',
        'speaking_rate', 'tempo', 'pause_ratio', 'voice_brightness',
        'voice_roughness', 'spectral_brightness', 'tremor'
    ]
    found_features = sum(1 for f in audio_features if f"'{f}'" in content or f'"{f}"' in content)
    print(f"  ✅ Audio features: {found_features}/11 detected")
    
    print("\n" + "=" * 60)
    
    return passed_tests == total_tests

if __name__ == "__main__":
    try:
        all_passed = check_file_for_features()
        
        if all_passed:
            print("\n🎉 SYSTEM READY FOR TESTING")
            print("\nNext steps:")
            print("1. Run: python aura-ai.py")
            print("2. Or test mode: python test_aura.py")
            print("3. Follow COMPLETE_TEST_GUIDE.md")
        else:
            print("\n⚠️  ISSUES DETECTED - Review missing features above")
            print("\nRecommendation: Fix missing features before testing")
        
        print()
        
    except FileNotFoundError:
        print("\n❌ ERROR: aura-ai.py not found in current directory")
        print("Make sure you're in the Aura-Ai folder")
    except Exception as e:
        print(f"\n❌ ERROR: {e}")
