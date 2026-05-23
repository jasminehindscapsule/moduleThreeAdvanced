class DigitalClock {
  constructor(prefix) {
    this.prefix = prefix;
  }
  display() {
    let date = new Date();
    //create 3 variables in one go using array destructuring
    let [hours, mins, secs] = [
      date.getHours(),
      date.getMinutes(),
      date.getSeconds(),
    ];

    if (hours < 10) hours = "0" + hours;
    if (mins < 10) mins = "0" + mins;
    if (secs < 10) secs = "0" + secs;
    console.log(`${this.prefix} ${hours}:${mins}:${secs}`);
  }
  stop() {
    clearInterval(this.timer);
  }
  start() {
    this.display();
    this.timer = setInterval(() => this.display(), 1000);
  }
}
// const myClock = new DigitalClock("my clock:");
// myClock.start();

// class PrecisionClock extends DigitalClock {
//   constructor(prefix, precision = 1000) {
//     super(prefix);
//     this.precision = precision;
//   }

//   display() {
//   let date = new Date();

//   let [hours, mins, secs, ms] = [
//     date.getHours(),
//     date.getMinutes(),
//     date.getSeconds(),
//     date.getMilliseconds()
//   ];

//   if (hours < 10) hours = '0' + hours;
//   if (mins < 10) mins = '0' + mins;
//   if (secs < 10) secs = '0' + secs;

//   if (ms < 10) ms = '00' + ms;
//   else if (ms < 100) ms = '0' + ms;

//   console.log(`${this.prefix} ${hours}:${mins}:${secs}:${ms}`);
// }

//   start() {
//     this.display();
//     this.timer = setInterval(() => this.display(), this.precision);
//   }
// }

// const fastClock = new PrecisionClock('fast clock:', 1);

// fastClock.start();

class AlarmClock extends DigitalClock {
  constructor(prefix, wakeupTime = "07:00") {
    super(prefix);
    this.wakeupTime = wakeupTime;
  }

  display() {
    let date = new Date();

    let [hours, mins] = [
      date.getHours(),
      date.getMinutes()
    ];

    if (hours < 10) hours = '0' + hours;
    if (mins < 10) mins = '0' + mins;

    let currentTime = `${hours}:${mins}`;

    if (currentTime === this.wakeupTime) {
      console.log("Wake Up");
      this.stop();
    } else {
      super.display();
    }
  }
}

const alarm = new AlarmClock('alarm:', '14:19');
alarm.start();