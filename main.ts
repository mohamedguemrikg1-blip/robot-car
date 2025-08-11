RobotCar_Keyestudio.Motors.move(10000)
PCA9685.setLedDutyCycle(PCA9685.LEDNum.LED15, 100, 64)
datalogger.mirrorToSerial(true)
datalogger.includeTimestamp(FlashLogTimeStampFormat.Minutes)
let robot_car = sonar.ping(
DigitalPin.P7,
DigitalPin.P11,
PingUnit.Inches
)
RobotCar_Keyestudio.Leds.showBlue()
RobotCar_Keyestudio.Motors.steer(100, -200)
record.setMicGain(record.AudioLevels.High)
record.startRecording(record.BlockingState.Blocking)
power.lowPowerRequest()
