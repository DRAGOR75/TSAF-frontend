function convertMilliseconds(ms: number) {
  // Calculate minutes
  const minutes = Math.floor(ms / 60000);
  // Calculate seconds
  const seconds = Math.floor((ms % 60000) / 1000);
  // Calculate remaining milliseconds
  const milliseconds = ms % 1000;

  // Format the output to mm:ss.ms
  const formatted =
    String(minutes).padStart(2, "0").slice(0, 2) +
    ":" +
    String(seconds).padStart(2, "0").slice(0, 2) +
    "." +
    String(milliseconds).padStart(2, "0").slice(0, 2);

  return formatted;
}

function convertStringToNumber(input: string) {
  const number = Number(input);
  if (isNaN(number)) {
    return input;
  }
  if (!Number.isInteger(number)) {
    return number;
  }
  return Math.trunc(number);
}

const formatDate = (date: string) => {
  const d = new Date(String(date).replace(/ BC/g, ""));
  return d.toISOString().split("T")[0]; // "YYYY-MM-DD" format
};

function stringToColor(string: string) {
  let hash = 0;
  let i;

  /* eslint-disable no-bitwise */
  for (i = 0; i < string.length; i += 1) {
    hash = string.charCodeAt(i) + ((hash << 5) - hash);
  }

  let color = "#";

  for (i = 0; i < 3; i += 1) {
    const value = (hash >> (i * 8)) & 0xff;
    color += `00${value.toString(16)}`.slice(-2);
  }
  /* eslint-enable no-bitwise */

  return color;
}

function stringAvatar(name: string = "") {
  const nameArr = name.split(" ");
  const firstName: string = nameArr[0];
  const lastName = nameArr.slice(1, nameArr.length).join(" ");

  return {
    children: `${firstName ? String(firstName[0]).toUpperCase() : ""}${
      lastName ? String(lastName[0]).toUpperCase() : ""
    }`,
  };
}

export {
  convertMilliseconds,
  convertStringToNumber,
  formatDate,
  stringAvatar,
  stringToColor,
};
