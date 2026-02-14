/*
 * SPOC - Soil/Object Classification Sensor
 * Simulates classification: soil type LED, object type LED
 * Button triggers "capture" -> random classification
 */
#define LED_SOIL 2
#define LED_OBJECT 3
#define BTN 6

const char* SOIL[] = {"regolith", "sand", "dust"};
const char* OBJ[] = {"rock", "pebble", "outcrop"};

void setup() {
  Serial.begin(9600);
  pinMode(LED_SOIL, OUTPUT);
  pinMode(LED_OBJECT, OUTPUT);
  pinMode(BTN, INPUT_PULLUP);
  Serial.println(F("SPOC Sensor Ready"));
}

void loop() {
  if (digitalRead(BTN) == LOW) {
    delay(50);
    while (digitalRead(BTN) == LOW) delay(10);
    int si = random(3);
    int oi = random(3);
    Serial.print(F("SPOC soil="));
    Serial.print(SOIL[si]);
    Serial.print(F(" object="));
    Serial.println(OBJ[oi]);
    digitalWrite(LED_SOIL, HIGH);
    digitalWrite(LED_OBJECT, HIGH);
    delay(300);
    digitalWrite(LED_SOIL, LOW);
    digitalWrite(LED_OBJECT, LOW);
  }
  delay(50);
}
