function randomDelay() {
  return new Promise((resolve, reject) => {
    const delay = Math.floor(Math.random() * 20) + 1;
    setTimeout(() => {
      if (delay % 2 === 0) {
        resolve(delay);
      } else {
        reject(delay);
      }
    }, delay * 1000);
  });
}

randomDelay()
  .then((delay) => {
    console.log(
      `Success! Delay was ${delay} seconds.`
    );
  })
  .catch((delay) => {
    console.log(
      `Failure! Delay was ${delay} seconds.`
    );
  });