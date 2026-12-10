#include <Adafruit_NeoPixel.h>
#include <DHT.h>

#define LED_PIN     4
#define NUM_LEDS    52
#define BUTTON_PIN  2
#define DHT_PIN     3

Adafruit_NeoPixel strip(NUM_LEDS, LED_PIN, NEO_GRB + NEO_KHZ800);
#define DHTTYPE DHT11
DHT dht(DHT_PIN, DHTTYPE);

// ---------------- MODES ----------------
enum Mode { OFF_MODE, STATIC_MODE, COLOR_MODE, TEMP_MODE, FLAME_MODE };
Mode currentMode = OFF_MODE;

// ---------------- BUTTON ----------------
bool buttonState = HIGH, lastButtonState = HIGH;
unsigned long pressStart = 0;
bool longPressTriggered = false;

unsigned long lastReleaseTime = 0;
bool waitingForDouble = false;

const int debounceDelay = 50;
const int longPressTime = 2000;
const int doublePressGap = 250;

// ---------------- BRIGHTNESS ----------------
int brightness = 100;

// ---------------- COLORS ----------------
int colorIndex = 0;
uint32_t selectedColor;

uint32_t colors[6];

// ---------------- FLAME ----------------
int heat[NUM_LEDS];

// ---------------- SETUP ----------------
void setup() {
  Serial.begin(115200);

  pinMode(BUTTON_PIN, INPUT_PULLUP);

  strip.begin();
  strip.setBrightness(brightness);
  strip.show();

  dht.begin();
  randomSeed(analogRead(0));

  colors[0] = strip.Color(0,150,150);   // teal
  colors[1] = strip.Color(255,255,255); // white
  colors[2] = strip.Color(255,180,50);  // warm yellow
  colors[3] = strip.Color(255,0,0);     // red
  colors[4] = strip.Color(255,100,150); // soft pink
  colors[5] = strip.Color(255,0,255);   // magenta

  selectedColor = colors[0];
}

// ---------------- LOOP ----------------
void loop() {
  handleButton();

  switch (currentMode) {

    case OFF_MODE:
      strip.clear();
      strip.show();
      return;

    case STATIC_MODE:
      setAll(selectedColor);
      break;

    case COLOR_MODE:
      setAll(colors[colorIndex]);
      break;

    case TEMP_MODE:
      tempColor();
      break;

    case FLAME_MODE:
      flameSmooth();
      break;
  }
}

// ---------------- BUTTON ----------------
void handleButton() {
  bool reading = digitalRead(BUTTON_PIN);

  if (reading != lastButtonState) delay(debounceDelay);

  if (reading != buttonState) {
    buttonState = reading;

    if (buttonState == LOW) {
      pressStart = millis();
      longPressTriggered = false;
    }
    else {
      if (!longPressTriggered) {

        // DOUBLE PRESS → OFF
        if (waitingForDouble &&
            (millis() - lastReleaseTime <= doublePressGap)) {

          currentMode = OFF_MODE;
          Serial.println("OFF");
          waitingForDouble = false;
          return;

        } else {
          waitingForDouble = true;
          lastReleaseTime = millis();
        }
      }
    }
  }

  // LONG PRESS (NO RELEASE NEEDED)
  if (buttonState == LOW && !longPressTriggered) {
    if (millis() - pressStart >= longPressTime) {

      longPressTriggered = true;

      if (currentMode == OFF_MODE) {
        currentMode = STATIC_MODE;
      } else {
        currentMode = (Mode)((currentMode + 1) % 5);
        if (currentMode == OFF_MODE) currentMode = STATIC_MODE;
      }

      Serial.print("Mode: ");
      Serial.println(currentMode);

      flashTwice();
    }
  }

  // SINGLE PRESS
  if (waitingForDouble &&
      (millis() - lastReleaseTime > doublePressGap)) {

    waitingForDouble = false;

    if (currentMode == COLOR_MODE) {
      colorIndex = (colorIndex + 1) % 6;
      selectedColor = colors[colorIndex];

      Serial.print("Color Index: ");
      Serial.println(colorIndex);
    }
    else if (currentMode != OFF_MODE) {
      brightness += 50;
      if (brightness > 250) brightness = 10;

      strip.setBrightness(brightness);
      strip.show();

      Serial.print("Brightness: ");
      Serial.println(brightness);
    }
  }

  lastButtonState = reading;
}

// ---------------- LED ----------------
void setAll(uint32_t c) {
  for (int i = 0; i < NUM_LEDS; i++) {
    strip.setPixelColor(i, c);
  }
  strip.show();
}

// ---------------- TEMP ----------------
void tempColor() {
  float t = dht.readTemperature();
  if (isnan(t)) return;

  int r,g,b;

  if (t<20){r=0;g=0;b=255;}
  else if(t<25){r=0;g=map(t,20,25,0,255);b=map(t,20,25,255,0);}
  else if(t<30){r=map(t,25,30,0,255);g=255;b=0;}
  else if(t<35){r=255;g=map(t,30,35,255,0);b=0;}
  else{r=255;g=0;b=0;}

  setAll(strip.Color(r,g,b));
}

// ---------------- FLAME ----------------
void flameSmooth() {
  for (int i = 0; i < NUM_LEDS; i++) {
    heat[i] = constrain((heat[i] + random(20, 80)) * 0.85, 0, 255);

    int t = heat[i];
    int r = constrain(t * 1.5, 0, 255);
    int g = constrain(t * 0.4, 0, 255);
    int b = 0;

    strip.setPixelColor(i, strip.Color(r, g, b));
  }

  strip.show();
  delay(60);
}

// ---------------- FLASH ----------------
void flashTwice() {
  uint32_t c = selectedColor;

  for (int i = 0; i < 2; i++) {
    setAll(c);
    delay(120);

    strip.clear();
    strip.show();
    delay(120);
  }

  strip.setBrightness(brightness);
}
