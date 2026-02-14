/*
 * AEGIS Rover - Arduino Mimic
 * Autonomous Exploration for Gathering Increased Science
 * 
 * Simulates NASA Perseverance rover AEGIS behavior with:
 * - Status LEDs (power, mode, scanning, collecting)
 * - Servo "instrument arm" for spectrometer positioning
 * - Target detection (button + random simulation)
 * - Serial output for mission control
 * 
 * Hardware:
 * - Arduino Uno/Nano
 * - 4x LEDs + 220Ω resistors
 * - 1x Servo (SG90)
 * - 1x Button
 * - 1x Potentiometer (optional, for power simulation)
 */

#include <Servo.h>

// === PINS ===
#define LED_POWER     2   // Green - power/status OK
#define LED_MODE      3   // Blue - science mode, Yellow blink = efficiency
#define LED_SCANNING  4   // Blue blink - scanning for targets
#define LED_COLLECT   5   // Red - collecting science data
#define BTN_SCAN      6   // Button to trigger scan
#define SERVO_PIN     9   // Instrument arm (PIXL/SHERLOC)
#define POT_POWER     A0  // Optional: potentiometer for power simulation

// === ROVER STATE ===
enum Mode { SCIENCE_DRIVEN, EFFICIENCY_DRIVEN };
enum State { IDLE, SCANNING, COLLECTING, DRIVING };

Mode roverMode = SCIENCE_DRIVEN;
State roverState = IDLE;
int power = 87;           // Simulated battery %
int heading = 45;         // 0-360 degrees
int targetsFound = 0;
int dataCollected = 0;
int sol = 0;              // Martian day counter
unsigned long lastScan = 0;
unsigned long lastBlink = 0;
bool ledState = false;

Servo instrumentArm;

// Target types (matching simulator)
const char* TARGET_TYPES[] = {"basalt", "clay", "sulfate", "iron_oxide", "carbonate", "silicate"};
const int NUM_TYPES = 6;

void setup() {
  Serial.begin(9600);
  
  pinMode(LED_POWER, OUTPUT);
  pinMode(LED_MODE, OUTPUT);
  pinMode(LED_SCANNING, OUTPUT);
  pinMode(LED_COLLECT, OUTPUT);
  pinMode(BTN_SCAN, INPUT_PULLUP);
  
  instrumentArm.attach(SERVO_PIN);
  instrumentArm.write(90);  // Neutral/stowed position
  
  randomSeed(analogRead(A1));  // Seed from floating pin
  
  Serial.println(F("=== AEGIS ROVER INIT ==="));
  Serial.println(F("PERSEVERANCE-AEGIS | Mars 2020"));
  Serial.println(F("Mode: SCIENCE_DRIVEN"));
  Serial.println(F("Ready for autonomous exploration."));
  Serial.println();
}

void loop() {
  unsigned long now = millis();
  
  // Read power from potentiometer if connected (else use simulated)
  int potVal = analogRead(POT_POWER);
  power = map(potVal, 0, 1023, 50, 100);
  
  // Mode toggle: hold button 2+ seconds = switch mode
  static unsigned long btnPressStart = 0;
  if (digitalRead(BTN_SCAN) == LOW) {
    if (btnPressStart == 0) btnPressStart = now;
    if (now - btnPressStart > 2000) {
      roverMode = (roverMode == SCIENCE_DRIVEN) ? EFFICIENCY_DRIVEN : SCIENCE_DRIVEN;
      Serial.print(F("MODE_CHANGE: "));
      Serial.println(roverMode == SCIENCE_DRIVEN ? "science_driven" : "efficiency_driven");
      btnPressStart = 0;
      while (digitalRead(BTN_SCAN) == LOW) delay(10);
    }
  } else {
    if (btnPressStart > 0 && (now - btnPressStart < 500) && (now - btnPressStart > 50)) {
      // Short press = scan (50ms debounce)
      triggerScan();
    }
    btnPressStart = 0;
  }
  
  // State machine
  switch (roverState) {
    case IDLE:
      handleIdle(now);
      break;
    case SCANNING:
      handleScanning(now);
      break;
    case COLLECTING:
      handleCollecting(now);
      break;
    case DRIVING:
      handleDriving(now);
      break;
  }
  
  // Update LEDs
  updateLEDs(now);
  
  delay(50);
}

void triggerScan() {
  if (roverState != IDLE) return;
  roverState = SCANNING;
  lastScan = millis();
  Serial.println(F("SCAN_INITIATED: Autonomous target identification cycle started."));
}

void handleIdle(unsigned long now) {
  // Power LED indicates status
  digitalWrite(LED_POWER, power > 20 ? HIGH : LOW);
  
  // Simulate occasional autonomous scan (every 30 sec)
  if (now - lastScan > 30000) {
    triggerScan();
  }
}

void handleScanning(unsigned long now) {
  unsigned long elapsed = now - lastScan;
  
  if (elapsed < 3000) {
    // Scanning animation: servo pans, blink LED
    int angle = 45 + (elapsed / 50) % 90;
    instrumentArm.write(angle);
  } else {
    // Scan complete - simulate targets found
    int numTargets = 2 + random(3);
    targetsFound += numTargets;
    sol++;
    
    Serial.print(F("TARGETS_IDENTIFIED: AI identified "));
    Serial.print(numTargets);
    Serial.println(F(" targets."));
    
    for (int i = 0; i < numTargets; i++) {
      int idx = random(NUM_TYPES);
      int conf = 60 + random(40);
      int prio = conf >= 85 ? 1 : conf >= 70 ? 2 : 3;
      Serial.print(F("  TGT: "));
      Serial.print(TARGET_TYPES[idx]);
      Serial.print(F(" conf="));
      Serial.print(conf);
      Serial.print(F("% prio="));
      Serial.println(prio);
    }
    
    instrumentArm.write(90);
    roverState = COLLECTING;
    lastScan = now;
  }
}

void handleCollecting(unsigned long now) {
  static unsigned long collectStart = 0;
  if (collectStart == 0) collectStart = now;
  
  unsigned long elapsed = now - collectStart;
  
  if (elapsed < 2000) {
    // Deploy instrument - servo moves to "analyzing" position
    instrumentArm.write(120);
    digitalWrite(LED_COLLECT, HIGH);
  } else if (elapsed < 4000) {
    // Collecting - slight movement
    int angle = 115 + (elapsed / 100) % 10;
    instrumentArm.write(angle);
  } else {
    // Done
    dataCollected++;
    instrumentArm.write(90);  // Stow
    digitalWrite(LED_COLLECT, LOW);
    
    Serial.print(F("COLLECTION_COMPLETE: Data collected. Total: "));
    Serial.println(dataCollected);
    
    collectStart = 0;
    roverState = IDLE;
  }
}

void handleDriving(unsigned long now) {
  // Placeholder for drive simulation
  roverState = IDLE;
}

void updateLEDs(unsigned long now) {
  // Power: solid if OK
  digitalWrite(LED_POWER, (power > 20 && roverState != SCANNING) ? HIGH : LOW);
  
  // Mode: solid blue = science, slow blink = efficiency
  if (roverMode == SCIENCE_DRIVEN) {
    digitalWrite(LED_MODE, HIGH);
  } else {
    digitalWrite(LED_MODE, (now / 500) % 2 == 0 ? HIGH : LOW);
  }
  
  // Scanning: fast blink
  if (roverState == SCANNING) {
    digitalWrite(LED_SCANNING, (now / 150) % 2 == 0 ? HIGH : LOW);
  } else {
    digitalWrite(LED_SCANNING, LOW);
  }
  
  // Collect: handled in handleCollecting
  if (roverState != COLLECTING) {
    digitalWrite(LED_COLLECT, LOW);
  }
}
