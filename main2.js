function bb(seconds) {
  return new Promise((resolve, reject) => {
    let intervalid = setInterval(() => {
      if (Math.random() > 0.7) {
        clearInterval(intervalid);
      } else {
        console.log(123);
      }
    }, 1000);

    setTimeout(() => {
      if (Math.random() > 0.5) {
        resolve("success");
      } else {
        reject("error");
      }
    }, seconds * 1000);
  });
}

async function nn() {
  try {
    const msg = await bb(1);
    console.log(msg);
  } catch (e) {
    console.error(e);
  }
}

nn();
