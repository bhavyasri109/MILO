"""
Fast Emotion Detection Training - Optimized for Speed
Uses smaller model and reduced epochs for quick training
"""
import numpy as np
import matplotlib.pyplot as plt
import os
os.environ['TF_CPP_MIN_LOG_LEVEL'] = '2'

from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import Conv2D, MaxPooling2D, Dense, Dropout, Flatten, BatchNormalization
from tensorflow.keras.optimizers import Adam
from tensorflow.keras.preprocessing.image import ImageDataGenerator
from tensorflow.keras.callbacks import ModelCheckpoint, EarlyStopping, ReduceLROnPlateau
import tensorflow as tf

print("=" * 70)
print("⚡ FAST EMOTION DETECTION TRAINING - OPTIMIZED")
print("=" * 70)

# Check GPU
print(f"\n🔍 TensorFlow version: {tf.__version__}")
gpus = tf.config.list_physical_devices('GPU')
if gpus:
    print(f"✅ GPU available: {len(gpus)} device(s)")
else:
    print("⚠️  Using CPU (optimized for speed)")

# ==================== FAST CONFIGURATION ====================
CONFIG = {
    'img_size': 48,
    'batch_size': 64,  # Larger batches = faster
    'epochs': 15,      # Reduced from 50
    'learning_rate': 0.001,  # Higher LR for faster convergence
    'num_classes': 7,
    'data_dir': 'data',
    'model_save_path': 'emotion_fast_model.h5',
    'use_augmentation': False,  # Disabled for speed
    'train_subset': 1.0  # Use 100% of data (set to 0.5 for 50%, etc)
}

print(f"\n⚡ Fast Training Configuration:")
for key, value in CONFIG.items():
    print(f"   {key:20s}: {value}")

# ==================== DATA PREPARATION ====================
print("\n📁 Loading data...")

train_dir = os.path.join(CONFIG['data_dir'], 'train')
test_dir = os.path.join(CONFIG['data_dir'], 'test')

if not os.path.exists(train_dir):
    print(f"❌ ERROR: {train_dir} not found")
    exit(1)

# Simple preprocessing (no augmentation for speed)
train_datagen = ImageDataGenerator(rescale=1./255)
test_datagen = ImageDataGenerator(rescale=1./255)

train_generator = train_datagen.flow_from_directory(
    train_dir,
    target_size=(CONFIG['img_size'], CONFIG['img_size']),
    batch_size=CONFIG['batch_size'],
    color_mode='grayscale',
    class_mode='categorical',
    shuffle=True
)

test_generator = test_datagen.flow_from_directory(
    test_dir,
    target_size=(CONFIG['img_size'], CONFIG['img_size']),
    batch_size=CONFIG['batch_size'],
    color_mode='grayscale',
    class_mode='categorical'
)

num_train = train_generator.samples
num_test = test_generator.samples

print(f"✅ Training images: {num_train}")
print(f"✅ Test images: {num_test}")

# ==================== LIGHTWEIGHT MODEL ====================
print("\n🏗️  Building lightweight CNN...")

model = Sequential([
    # Block 1
    Conv2D(64, (3, 3), activation='relu', input_shape=(48, 48, 1), padding='same'),
    BatchNormalization(),
    Conv2D(64, (3, 3), activation='relu', padding='same'),
    BatchNormalization(),
    MaxPooling2D((2, 2)),
    Dropout(0.25),
    
    # Block 2
    Conv2D(128, (3, 3), activation='relu', padding='same'),
    BatchNormalization(),
    Conv2D(128, (3, 3), activation='relu', padding='same'),
    BatchNormalization(),
    MaxPooling2D((2, 2)),
    Dropout(0.25),
    
    # Block 3
    Conv2D(256, (3, 3), activation='relu', padding='same'),
    BatchNormalization(),
    MaxPooling2D((2, 2)),
    Dropout(0.25),
    
    # Dense layers
    Flatten(),
    Dense(512, activation='relu'),
    BatchNormalization(),
    Dropout(0.5),
    Dense(256, activation='relu'),
    Dropout(0.4),
    Dense(CONFIG['num_classes'], activation='softmax')
])

print("\n📐 Model Summary:")
model.summary()

total_params = model.count_params()
print(f"\n✅ Total parameters: {total_params:,} ({total_params/(1024*1024):.1f}M)")

# ==================== COMPILATION ====================
print("\n⚙️  Compiling...")

model.compile(
    loss='categorical_crossentropy',
    optimizer=Adam(learning_rate=CONFIG['learning_rate']),
    metrics=['accuracy']
)

# ==================== CALLBACKS ====================
callbacks = [
    ModelCheckpoint(
        CONFIG['model_save_path'],
        monitor='val_accuracy',
        save_best_only=True,
        mode='max',
        verbose=1
    ),
    EarlyStopping(
        monitor='val_accuracy',
        patience=5,  # Stop if no improvement for 5 epochs
        restore_best_weights=True,
        verbose=1
    ),
    ReduceLROnPlateau(
        monitor='val_loss',
        factor=0.5,
        patience=3,
        min_lr=1e-6,
        verbose=1
    )
]

# ==================== TRAINING ====================
print("\n" + "=" * 70)
print("⚡ STARTING FAST TRAINING")
print("=" * 70)
print(f"\n📊 Epochs: {CONFIG['epochs']}")
print(f"⏱️  Estimated time: ~{CONFIG['epochs'] * 3:.0f} minutes")
print(f"🎯 Target accuracy: 60-65%\n")

steps_per_epoch = int(num_train * CONFIG['train_subset']) // CONFIG['batch_size']
validation_steps = num_test // CONFIG['batch_size']

history = model.fit(
    train_generator,
    steps_per_epoch=steps_per_epoch,
    epochs=CONFIG['epochs'],
    validation_data=test_generator,
    validation_steps=validation_steps,
    callbacks=callbacks,
    verbose=1
)

# ==================== SAVE & VISUALIZE ====================
print("\n💾 Saving final model...")
model.save('emotion_fast_final.h5')

print("\n📈 Generating plots...")
fig, axes = plt.subplots(1, 2, figsize=(15, 5))

axes[0].plot(history.history['accuracy'], label='Training')
axes[0].plot(history.history['val_accuracy'], label='Validation')
axes[0].set_title('Model Accuracy - Fast Training')
axes[0].set_xlabel('Epoch')
axes[0].set_ylabel('Accuracy')
axes[0].legend()
axes[0].grid(True)

axes[1].plot(history.history['loss'], label='Training')
axes[1].plot(history.history['val_loss'], label='Validation')
axes[1].set_title('Model Loss - Fast Training')
axes[1].set_xlabel('Epoch')
axes[1].set_ylabel('Loss')
axes[1].legend()
axes[1].grid(True)

plt.tight_layout()
plt.savefig('training_history_fast.png', dpi=150)

# ==================== EVALUATION ====================
print("\n" + "=" * 70)
print("📊 FINAL EVALUATION")
print("=" * 70)

test_loss, test_accuracy = model.evaluate(test_generator, steps=validation_steps, verbose=0)
best_val_acc = max(history.history['val_accuracy'])
best_epoch = history.history['val_accuracy'].index(best_val_acc) + 1

print(f"\n✅ Test Accuracy: {test_accuracy*100:.2f}%")
print(f"✅ Best Validation Accuracy: {best_val_acc*100:.2f}% (Epoch {best_epoch})")
print(f"✅ Training completed in {len(history.history['loss'])} epochs")

print("\n" + "=" * 70)
print("✅ TRAINING COMPLETE!")
print("=" * 70)
print(f"\n📁 Files saved:")
print(f"   - Best model: {CONFIG['model_save_path']}")
print(f"   - Final model: emotion_fast_final.h5")
print(f"   - Plot: training_history_fast.png")

print(f"\n🎯 Next steps:")
print(f"   1. Update face.py to use: {CONFIG['model_save_path']}")
print(f"   2. Run: py -3.11 face.py --mode webcam")
print(f"   3. Test real-time detection!")

print("\n" + "=" * 70)
