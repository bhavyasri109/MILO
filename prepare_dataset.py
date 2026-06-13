"""
Prepare FER2013 dataset from CSV for training
Converts CSV to image folders
"""
import numpy as np
import pandas as pd 
from PIL import Image
from tqdm import tqdm
import os

print("=" * 70)
print("📊 FER2013 DATASET PREPARATION")
print("=" * 70)

# Convert string to integer
def atoi(s):
    n = 0
    for i in s:
        n = n*10 + ord(i) - ord("0")
    return n

# Making folders
print("\n📁 Creating data folders...")
outer_names = ['test','train']
inner_names = ['angry', 'disgusted', 'fearful', 'happy', 'sad', 'surprised', 'neutral']

os.makedirs('data', exist_ok=True)
for outer_name in outer_names:
    os.makedirs(os.path.join('data', outer_name), exist_ok=True)
    for inner_name in inner_names:
        os.makedirs(os.path.join('data', outer_name, inner_name), exist_ok=True)

print("✅ Folders created")

# Counters for each category
counters = {
    'train': {'angry': 0, 'disgusted': 0, 'fearful': 0, 'happy': 0, 'sad': 0, 'surprised': 0, 'neutral': 0},
    'test': {'angry': 0, 'disgusted': 0, 'fearful': 0, 'happy': 0, 'sad': 0, 'surprised': 0, 'neutral': 0}
}

emotion_map = {
    0: 'angry',
    1: 'disgusted', 
    2: 'fearful',
    3: 'happy',
    4: 'sad',
    5: 'surprised',
    6: 'neutral'
}

# Read CSV
csv_path = 'fer2013.csv'
if not os.path.exists(csv_path):
    print(f"\n❌ ERROR: {csv_path} not found!")
    print("   Make sure fer2013.csv is in the same folder as this script")
    exit(1)

print(f"\n📖 Reading {csv_path}...")
df = pd.read_csv(csv_path)
print(f"✅ Loaded {len(df)} images")

mat = np.zeros((48,48), dtype=np.uint8)
print("\n🖼️  Converting images...")

# Read CSV line by line with progress bar
for i in tqdm(range(len(df)), desc="Processing"):
    txt = df['pixels'][i]
    words = txt.split()
    
    # The image size is 48x48 (2304 pixels)
    for j in range(2304):
        xind = j // 48
        yind = j % 48
        mat[xind][yind] = atoi(words[j])

    img = Image.fromarray(mat)
    emotion_label = emotion_map[df['emotion'][i]]
    
    # Split: first 28709 for train, rest for test
    if i < 28709:
        folder = 'train'
        count = counters['train'][emotion_label]
        img.save(f'data/train/{emotion_label}/im{count}.png')
        counters['train'][emotion_label] += 1
    else:
        folder = 'test'
        count = counters['test'][emotion_label]
        img.save(f'data/test/{emotion_label}/im{count}.png')
        counters['test'][emotion_label] += 1

print("\n" + "=" * 70)
print("✅ DATASET PREPARATION COMPLETE!")
print("=" * 70)

print("\n📊 Training Set Statistics:")
for emotion, count in counters['train'].items():
    print(f"   {emotion.capitalize():12s}: {count:5d} images")
print(f"   {'Total':12s}: {sum(counters['train'].values()):5d} images")

print("\n📊 Test Set Statistics:")
for emotion, count in counters['test'].items():
    print(f"   {emotion.capitalize():12s}: {count:5d} images")
print(f"   {'Total':12s}: {sum(counters['test'].values()):5d} images")

print("\n📁 Dataset structure:")
print("   data/")
print("   ├── train/")
print("   │   ├── angry/")
print("   │   ├── disgusted/")
print("   │   ├── fearful/")
print("   │   ├── happy/")
print("   │   ├── sad/")
print("   │   ├── surprised/")
print("   │   └── neutral/")
print("   └── test/")
print("       └── (same structure)")

print("\n🎯 Next step: Train the model")
print("   Run: python face.py --mode train")
print("=" * 70)
