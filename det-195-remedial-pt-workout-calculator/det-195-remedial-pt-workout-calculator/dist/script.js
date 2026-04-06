const { useMemo, useState } = React;
function RemedialPTCalculator() {
  const SCORING = {
    male_u25: {
      run: [
      [552, 60.0], [574, 59.5], [585, 59.0], [598, 58.5], [610, 58.0],
      [623, 57.5], [637, 57.0], [651, 56.5], [666, 56.0], [682, 55.5],
      [698, 55.0], [716, 54.5], [753, 53.5], [774, 52.0], [816, 49.0],
      [840, 46.5], [865, 44.0], [892, 41.0], [920, 38.0], [950, 35.0]],

      pushups: { 67: 20.0, 66: 19.8, 65: 19.6, 64: 19.4, 63: 19.2, 62: 19.0, 61: 18.8, 60: 18.6, 59: 18.4, 58: 18.2, 57: 18.0, 56: 17.8, 55: 17.6, 54: 17.5, 53: 17.4, 52: 17.2, 51: 17.0, 50: 16.8, 49: 16.6, 48: 16.2, 47: 16.0, 46: 15.6, 45: 15.4, 44: 15.0, 43: 14.6, 42: 14.4, 41: 14.0, 40: 13.6, 39: 13.0, 38: 12.6, 37: 12.0, 36: 11.6, 35: 11.0, 34: 10.6, 33: 10.0, 32: 7.0, 31: 4.0, 30: 1.0 },
      situps: { 58: 20.0, 57: 19.7, 56: 19.4, 55: 19.0, 54: 18.8, 53: 18.4, 52: 18.0, 51: 17.6, 50: 17.4, 49: 17.0, 48: 16.6, 47: 16.0, 46: 15.0, 45: 14.0, 44: 13.0, 43: 12.8, 42: 12.0, 41: 9.0, 40: 6.0, 39: 3.0 },
      mins: { run_max_sec: 950, pushups: 30, situps: 39 } },

    male_25_29: {
      run: [
      [562, 60.0], [585, 59.5], [598, 59.0], [610, 58.5], [623, 58.0],
      [637, 57.5], [651, 57.0], [666, 56.5], [682, 56.0], [698, 55.5],
      [716, 55.0], [734, 54.5], [753, 54.0], [773, 53.5], [794, 52.0],
      [816, 50.5], [840, 49.0], [865, 46.5], [892, 44.0], [920, 41.0],
      [950, 38.0], [982, 35.0]],

      pushups: { 62: 20.0, 61: 19.7, 60: 19.4, 59: 19.0, 58: 18.8, 57: 18.6, 56: 18.4, 55: 18.2, 54: 18.0, 53: 17.8, 52: 17.6, 51: 17.5, 50: 17.4, 49: 17.2, 48: 17.0, 47: 16.8, 46: 16.6, 45: 16.2, 44: 16.0, 43: 15.6, 42: 15.4, 41: 15.0, 40: 14.6, 39: 14.4, 38: 14.0, 37: 13.6, 36: 13.0, 35: 12.6, 34: 12.0, 33: 11.6, 32: 11.0, 31: 10.6, 30: 10.0, 29: 7.0, 28: 4.0, 27: 1.0 },
      situps: { 56: 20.0, 55: 19.5, 54: 19.0, 53: 18.8, 52: 18.4, 51: 18.0, 50: 17.6, 49: 17.4, 48: 17.0, 47: 16.6, 46: 16.0, 45: 15.0, 44: 14.0, 43: 13.0, 42: 12.8, 41: 12.0, 40: 9.0, 39: 6.0, 38: 3.0 },
      mins: { run_max_sec: 982, pushups: 27, situps: 38 } },

    male_30_34: {
      run: [
      [574, 60.0], [598, 59.5], [610, 59.0], [623, 58.5], [637, 58.0],
      [651, 57.5], [666, 57.0], [682, 56.5], [698, 56.0], [716, 55.5],
      [734, 55.0], [753, 54.5], [773, 54.0], [794, 53.5], [816, 52.0],
      [840, 50.5], [865, 48.0], [892, 45.5], [920, 43.0], [950, 40.5],
      [982, 38.0], [1017, 35.0]],

      pushups: { 57: 20.0, 56: 19.8, 55: 19.6, 54: 19.4, 53: 19.2, 52: 19.0, 51: 18.8, 50: 18.6, 49: 18.5, 48: 18.4, 47: 18.2, 46: 18.0, 45: 17.8, 44: 17.6, 43: 17.4, 42: 17.2, 41: 17.0, 40: 16.6, 39: 16.0, 38: 15.6, 37: 15.4, 36: 15.0, 35: 14.6, 34: 14.0, 33: 13.6, 32: 13.4, 31: 13.0, 30: 12.0, 29: 11.0, 28: 10.6, 27: 10.0, 26: 7.0, 25: 4.0, 24: 1.0 },
      situps: { 54: 20.0, 53: 19.7, 52: 19.4, 51: 19.0, 50: 18.8, 49: 18.4, 48: 18.0, 47: 17.6, 46: 17.4, 45: 17.0, 44: 16.6, 43: 16.0, 42: 15.0, 41: 14.0, 40: 13.0, 39: 12.0, 38: 9.0, 37: 6.0, 36: 3.0 },
      mins: { run_max_sec: 1017, pushups: 24, situps: 36 } },

    male_35_39: {
      run: [
      [585, 60.0], [610, 59.5], [623, 59.0], [637, 58.5], [651, 58.0],
      [666, 57.5], [682, 57.0], [698, 56.5], [716, 56.0], [734, 55.5],
      [753, 55.0], [773, 54.5], [794, 54.0], [816, 53.5], [840, 52.0],
      [865, 50.5], [892, 48.0], [920, 45.5], [950, 43.0], [982, 40.5],
      [1017, 38.0], [1053, 35.0]],

      pushups: { 51: 20.0, 50: 19.5, 49: 19.0, 48: 18.8, 47: 18.6, 46: 18.5, 45: 18.4, 44: 18.2, 43: 18.0, 42: 17.8, 41: 17.6, 40: 17.4, 39: 17.2, 38: 17.0, 37: 16.6, 36: 16.0, 35: 15.6, 34: 15.4, 33: 15.0, 32: 14.6, 31: 14.0, 30: 13.6, 29: 13.4, 28: 13.0, 27: 12.0, 26: 11.0, 25: 10.6, 24: 10.0, 23: 7.0, 22: 4.0, 21: 1.0 },
      situps: { 52: 20.0, 51: 19.7, 50: 19.4, 49: 19.0, 48: 18.8, 47: 18.4, 46: 18.0, 45: 17.6, 44: 17.4, 43: 17.0, 42: 16.6, 41: 16.0, 40: 15.0, 39: 14.0, 38: 13.0, 37: 12.0, 36: 9.0, 35: 6.0, 34: 3.0 },
      mins: { run_max_sec: 1053, pushups: 21, situps: 34 } },

    female_u25: {
      run: [
      [623, 60.0], [651, 59.5], [666, 59.0], [682, 58.5], [698, 58.0],
      [716, 57.5], [734, 57.0], [753, 56.5], [773, 56.0], [794, 55.5],
      [816, 55.0], [840, 54.5], [865, 54.0], [892, 53.5], [920, 52.0],
      [950, 50.5], [982, 49.0], [1017, 46.0], [1054, 42.5], [1094, 39.0],
      [1136, 35.0]],

      pushups: { 47: 20.0, 46: 19.8, 45: 19.6, 44: 19.4, 43: 19.2, 42: 19.0, 41: 18.8, 40: 18.6, 39: 18.4, 38: 18.2, 37: 18.0, 36: 17.8, 35: 17.6, 34: 17.2, 33: 17.0, 32: 16.8, 31: 16.6, 30: 16.4, 29: 16.2, 28: 16.0, 27: 15.0, 26: 14.6, 25: 14.4, 24: 14.0, 23: 13.0, 22: 12.6, 21: 12.0, 20: 11.6, 19: 11.0, 18: 10.0, 17: 7.0, 16: 4.0, 15: 1.0 },
      situps: { 54: 20.0, 53: 19.7, 52: 19.4, 51: 19.0, 50: 18.8, 49: 18.0, 48: 17.8, 47: 17.6, 46: 17.2, 45: 17.0, 44: 16.0, 43: 15.6, 42: 15.0, 41: 14.0, 40: 13.6, 39: 13.0, 38: 12.0, 37: 9.0, 36: 6.0, 35: 3.0 },
      mins: { run_max_sec: 1136, pushups: 15, situps: 35 } },

    female_25_29: {
      run: [
      [637, 60.0], [666, 59.5], [682, 59.0], [698, 58.5], [716, 58.0],
      [734, 57.5], [753, 57.0], [773, 56.5], [794, 56.0], [816, 55.5],
      [840, 55.0], [865, 54.5], [892, 54.0], [920, 53.5], [950, 52.0],
      [982, 50.5], [1017, 49.0], [1053, 45.5], [1094, 42.0], [1136, 38.5],
      [1183, 35.0]],

      pushups: { 47: 20.0, 46: 19.8, 45: 19.6, 44: 19.4, 43: 19.2, 42: 19.0, 41: 18.8, 40: 18.6, 39: 18.4, 38: 18.2, 37: 18.0, 36: 17.8, 35: 17.6, 34: 17.2, 33: 17.0, 32: 16.8, 31: 16.6, 30: 16.4, 29: 16.2, 28: 16.0, 27: 15.0, 26: 14.6, 25: 14.4, 24: 14.0, 23: 13.0, 22: 12.6, 21: 12.0, 20: 11.6, 19: 11.0, 18: 10.6, 17: 10.0, 16: 7.0, 15: 4.0, 14: 1.0 },
      situps: { 50: 20.0, 49: 19.5, 48: 19.0, 47: 18.8, 46: 18.0, 45: 17.8, 44: 17.2, 43: 17.0, 42: 16.0, 41: 15.6, 40: 15.0, 39: 14.6, 38: 14.0, 37: 13.6, 36: 13.0, 35: 12.6, 34: 12.0, 33: 9.0, 32: 6.0, 31: 3.0 },
      mins: { run_max_sec: 1183, pushups: 14, situps: 31 } },

    female_30_34: {
      run: [
      [651, 60.0], [682, 59.5], [698, 59.0], [716, 58.5], [734, 58.0],
      [753, 57.5], [773, 57.0], [794, 56.5], [816, 56.0], [840, 55.5],
      [865, 55.0], [892, 54.5], [920, 54.0], [950, 52.5], [982, 51.0],
      [1017, 49.5], [1054, 47.0], [1094, 44.5], [1136, 42.0], [1183, 38.5],
      [1233, 35.0]],

      pushups: { 46: 20.0, 45: 19.9, 44: 19.8, 43: 19.6, 42: 19.4, 41: 19.2, 40: 19.0, 39: 18.8, 38: 18.7, 37: 18.6, 36: 18.4, 35: 18.2, 34: 18.1, 33: 18.0, 32: 17.9, 31: 17.8, 30: 17.6, 29: 17.4, 28: 17.3, 27: 17.2, 26: 17.0, 25: 16.6, 24: 16.4, 23: 16.0, 22: 15.8, 21: 15.6, 20: 15.2, 19: 15.0, 18: 14.0, 17: 13.6, 16: 13.0, 15: 12.0, 14: 10.0, 13: 7.0, 12: 4.0, 11: 1.0 },
      situps: { 45: 20.0, 44: 19.7, 43: 19.4, 42: 19.0, 41: 18.8, 40: 18.0, 39: 17.6, 38: 17.0, 37: 16.6, 36: 16.4, 35: 16.0, 34: 15.6, 33: 15.0, 32: 14.0, 31: 13.6, 30: 13.0, 29: 12.0, 28: 9.0, 27: 6.0, 26: 3.0 },
      mins: { run_max_sec: 1233, pushups: 11, situps: 26 } },

    female_35_39: {
      run: [
      [666, 60.0], [698, 59.5], [716, 59.0], [734, 58.5], [753, 58.0],
      [773, 57.5], [794, 57.0], [816, 56.5], [840, 56.0], [865, 55.5],
      [892, 55.0], [920, 54.5], [950, 54.0], [982, 52.5], [1017, 51.0],
      [1053, 49.5], [1094, 47.0], [1136, 44.0], [1183, 41.0], [1233, 38.0],
      [1288, 35.0]],

      pushups: { 42: 20.0, 41: 19.7, 40: 19.4, 39: 19.0, 38: 18.8, 37: 18.7, 36: 18.6, 35: 18.4, 34: 18.2, 33: 18.1, 32: 18.0, 31: 17.9, 30: 17.8, 29: 17.6, 28: 17.4, 27: 17.3, 26: 17.2, 25: 17.0, 24: 16.6, 23: 16.4, 22: 16.0, 21: 15.8, 20: 15.6, 19: 15.2, 18: 15.0, 17: 14.0, 16: 13.6, 15: 13.0, 14: 12.0, 13: 10.0, 12: 7.0, 11: 4.0, 10: 1.0 },
      situps: { 43: 20.0, 42: 19.7, 41: 19.4, 40: 19.0, 39: 18.8, 38: 18.0, 37: 17.6, 36: 17.0, 35: 16.6, 34: 16.4, 33: 16.0, 32: 15.6, 31: 15.0, 30: 14.0, 29: 13.6, 28: 13.0, 27: 12.0, 26: 9.0, 25: 6.0, 24: 3.0 },
      mins: { run_max_sec: 1288, pushups: 10, situps: 24 } } };



  const { useMemo, useState } = React;

  const [sex, setSex] = useState("male");
  const [age, setAge] = useState("18");
  const [runTime, setRunTime] = useState("");
  const [pushups, setPushups] = useState("");
  const [situps, setSitups] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const timeToSeconds = timeStr => {
    const parts = timeStr.trim().split(":");
    if (parts.length !== 2) throw new Error("Run time must be in MM:SS format.");
    const minutes = Number(parts[0]);
    const seconds = Number(parts[1]);
    if (!Number.isInteger(minutes) || !Number.isInteger(seconds) || seconds < 0 || seconds > 59) {
      throw new Error("Run time must be in MM:SS format.");
    }
    return minutes * 60 + seconds;
  };

  const determineGroup = (sexValue, ageValue) => {
    const normalizedSex = sexValue === "female" ? "female" : "male";
    const numericAge = Number(ageValue);
    if (numericAge < 25) return `${normalizedSex}_u25`;
    if (numericAge >= 25 && numericAge <= 29) return `${normalizedSex}_25_29`;
    if (numericAge >= 30 && numericAge <= 34) return `${normalizedSex}_30_34`;
    if (numericAge >= 35 && numericAge <= 39) return `${normalizedSex}_35_39`;
    throw new Error("This site currently supports ages under 40 only.");
  };

  const scoreRun = (group, runSeconds) => {
    const table = SCORING[group].run;
    for (const [upperBound, points] of table) {
      if (runSeconds <= upperBound) return points;
    }
    return 0.0;
  };

  const scoreReps = (value, table) => {
    const thresholds = Object.keys(table).map(Number).sort((a, b) => b - a);
    for (const threshold of thresholds) {
      if (value >= threshold) return table[threshold];
    }
    return 0.0;
  };

  const scorePFA = (group, runSeconds, pushupCount, situpCount) => {
    const runPoints = scoreRun(group, runSeconds);
    const pushupPoints = scoreReps(pushupCount, SCORING[group].pushups);
    const situpPoints = scoreReps(situpCount, SCORING[group].situps);
    const total = Number((runPoints + pushupPoints + situpPoints).toFixed(1));

    const mins = SCORING[group].mins;
    const meetsComponentMin =
    runSeconds <= mins.run_max_sec &&
    pushupCount >= mins.pushups &&
    situpCount >= mins.situps;


    return {
      runPoints: Number(runPoints.toFixed(1)),
      pushupPoints: Number(pushupPoints.toFixed(1)),
      situpPoints: Number(situpPoints.toFixed(1)),
      total,
      meetsComponentMin,
      passed: total >= 75 && meetsComponentMin,
      remedialRequired: total < 85 };

  };

  const getVolumeLevel = totalScore => {
    if (totalScore < 75) return "low";
    if (totalScore < 85) return "medium";
    return "high";
  };

  const getWeakestArea = scoreData => {
    const deficits = {
      run: 60 - scoreData.runPoints,
      pushups: 20 - scoreData.pushupPoints,
      situps: 20 - scoreData.situpPoints };

    return Object.entries(deficits).sort((a, b) => b[1] - a[1])[0][0];
  };

  const buildRunWorkout = (volume, weakest = false) => {
    let workout;
    if (volume === "low") {
      workout = [
      "1.5 mile easy steady run",
      "2 x 200m relaxed stride-outs"];

    } else if (volume === "medium") {
      workout = [
      "2.0 mile steady run",
      "0.5 mile tempo run",
      "3 x 200m stride-outs"];

    } else {
      workout = [
      "2.5 mile steady run",
      "1.0 mile tempo run",
      "4 x 200m stride-outs"];

    }
    if (weakest) workout.push("Add 0.5 extra mile easy-moderate");
    return workout;
  };

  const buildPushupWorkout = (volume, weakest = false) => {
    let workout;
    if (volume === "low") {
      workout = [
      "3 rounds of 8 push-ups",
      "Rest 45-60 sec between rounds",
      "2 x 20 sec plank"];

    } else if (volume === "medium") {
      workout = [
      "4 rounds of 10 push-ups",
      "Rest 45 sec between rounds",
      "2 x 30 sec plank",
      "2 sets of 15 shoulder taps"];

    } else {
      workout = [
      "5 rounds of 12 push-ups",
      "Rest 45 sec between rounds",
      "3 x 35 sec plank",
      "3 sets of 20 shoulder taps"];

    }
    if (weakest) workout.push("Finish with 1 max-effort push-up set");
    return workout;
  };

  const buildSitupWorkout = (volume, weakest = false) => {
    let workout;
    if (volume === "low") {
      workout = [
      "3 rounds of 12 sit-ups",
      "2 rounds of 15 flutter kicks (4-count)",
      "2 x 20 sec plank"];

    } else if (volume === "medium") {
      workout = [
      "4 rounds of 15 sit-ups",
      "3 rounds of 20 flutter kicks (4-count)",
      "2 x 30 sec plank",
      "2 sets of 8 leg raises"];

    } else {
      workout = [
      "5 rounds of 18 sit-ups",
      "4 rounds of 25 flutter kicks (4-count)",
      "3 x 40 sec plank",
      "3 sets of 10 leg raises"];

    }
    if (weakest) workout.push("Add 1 extra round of sit-ups and flutter kicks");
    return workout;
  };

  const categoryLabel = (total, passed) => {
    if (total >= 90) return "Excellent";
    if (passed) return "Satisfactory";
    return "Unsatisfactory";
  };

  const result = useMemo(() => {
    if (!submitted) return null;
    try {
      const group = determineGroup(sex, age);
      const runSeconds = timeToSeconds(runTime);
      const pushupCount = Number(pushups);
      const situpCount = Number(situps);
      if (!Number.isFinite(pushupCount) || !Number.isFinite(situpCount)) {
        throw new Error("Push-ups and sit-ups must be numbers.");
      }
      const scoreData = scorePFA(group, runSeconds, pushupCount, situpCount);
      const volume = getVolumeLevel(scoreData.total);
      const weakest = getWeakestArea(scoreData);
      return {
        group,
        scoreData,
        volume,
        weakest,
        runWorkout: buildRunWorkout(volume, weakest === "run"),
        pushupWorkout: buildPushupWorkout(volume, weakest === "pushups"),
        situpWorkout: buildSitupWorkout(volume, weakest === "situps") };

    } catch (e) {
      return { error: e.message };
    }
  }, [submitted, sex, age, runTime, pushups, situps]);

  const handleSubmit = e => {
    e.preventDefault();
    setError("");
    setSubmitted(true);
  };

  const inputClass = "w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-zinc-500 focus:ring-2 focus:ring-zinc-200";
  const cardClass = "rounded-2xl bg-white p-5 shadow-sm ring-1 ring-zinc-200";

  return /*#__PURE__*/(
    React.createElement("div", { className: "min-h-screen bg-zinc-100 p-4 md:p-8" }, /*#__PURE__*/
    React.createElement("div", { className: "mx-auto max-w-6xl" }, /*#__PURE__*/
    React.createElement("div", { className: "mb-6 rounded-3xl bg-zinc-900 p-6 text-white shadow-lg" }, /*#__PURE__*/
    React.createElement("h1", { className: "text-3xl font-bold tracking-tight" }, "Remedial PT Workout Calculator"), /*#__PURE__*/
    React.createElement("p", { className: "mt-2 text-sm text-zinc-300" }, "Enter PFA inputs and get a workout tailored to your liking. REQUIRED FOR CADETS THAT SCORED BELOW 85.")), /*#__PURE__*/




    React.createElement("div", { className: "grid gap-6 lg:grid-cols-2" }, /*#__PURE__*/
    React.createElement("div", { className: cardClass }, /*#__PURE__*/
    React.createElement("h2", { className: "text-xl font-semibold text-zinc-900" }, "Cadet Inputs"), /*#__PURE__*/
    React.createElement("form", { onSubmit: handleSubmit, className: "mt-4 space-y-4" }, /*#__PURE__*/
    React.createElement("div", null, /*#__PURE__*/
    React.createElement("label", { className: "mb-1 block text-sm font-medium text-zinc-700" }, "Sex"), /*#__PURE__*/
    React.createElement("select", { value: sex, onChange: e => setSex(e.target.value), className: inputClass }, /*#__PURE__*/
    React.createElement("option", { value: "male" }, "Male"), /*#__PURE__*/
    React.createElement("option", { value: "female" }, "Female"))), /*#__PURE__*/



    React.createElement("div", null, /*#__PURE__*/
    React.createElement("label", { className: "mb-1 block text-sm font-medium text-zinc-700" }, "Age"), /*#__PURE__*/
    React.createElement("input", { value: age, onChange: e => setAge(e.target.value), type: "number", min: "17", max: "39", className: inputClass })), /*#__PURE__*/


    React.createElement("div", null, /*#__PURE__*/
    React.createElement("label", { className: "mb-1 block text-sm font-medium text-zinc-700" }, "1.5 Mile Run Time"), /*#__PURE__*/
    React.createElement("input", { value: runTime, onChange: e => setRunTime(e.target.value), placeholder: "MM:SS", className: inputClass })), /*#__PURE__*/


    React.createElement("div", null, /*#__PURE__*/
    React.createElement("label", { className: "mb-1 block text-sm font-medium text-zinc-700" }, "Push-ups"), /*#__PURE__*/
    React.createElement("input", { value: pushups, onChange: e => setPushups(e.target.value), type: "number", min: "0", className: inputClass })), /*#__PURE__*/


    React.createElement("div", null, /*#__PURE__*/
    React.createElement("label", { className: "mb-1 block text-sm font-medium text-zinc-700" }, "Sit-ups"), /*#__PURE__*/
    React.createElement("input", { value: situps, onChange: e => setSitups(e.target.value), type: "number", min: "0", className: inputClass })), /*#__PURE__*/


    React.createElement("button", { type: "submit", className: "w-full rounded-2xl bg-zinc-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-zinc-800" }, "Calculate Workout"))), /*#__PURE__*/





    React.createElement("div", { className: cardClass }, /*#__PURE__*/
    React.createElement("h2", { className: "text-xl font-semibold text-zinc-900" }, "Results"),
    !submitted && /*#__PURE__*/
    React.createElement("div", { className: "mt-4 rounded-2xl bg-zinc-50 p-4 text-sm text-zinc-600 ring-1 ring-zinc-200" }, "Fill out the form and press ", /*#__PURE__*/
    React.createElement("span", { className: "font-semibold" }, "Calculate Workout"), "."),



    (result === null || result === void 0 ? void 0 : result.error) && /*#__PURE__*/
    React.createElement("div", { className: "mt-4 rounded-2xl bg-red-50 p-4 text-sm text-red-700 ring-1 ring-red-200" },
    result.error),



    result && !result.error && /*#__PURE__*/
    React.createElement("div", { className: "mt-4 space-y-4" }, /*#__PURE__*/
    React.createElement("div", { className: "grid gap-3 sm:grid-cols-2 xl:grid-cols-3" }, /*#__PURE__*/
    React.createElement("div", { className: "rounded-2xl bg-zinc-50 p-4 ring-1 ring-zinc-200" }, /*#__PURE__*/
    React.createElement("div", { className: "text-xs uppercase tracking-wide text-zinc-500" }, "Total Score"), /*#__PURE__*/
    React.createElement("div", { className: "mt-1 text-2xl font-bold text-zinc-900" }, result.scoreData.total)), /*#__PURE__*/

    React.createElement("div", { className: "rounded-2xl bg-zinc-50 p-4 ring-1 ring-zinc-200" }, /*#__PURE__*/
    React.createElement("div", { className: "text-xs uppercase tracking-wide text-zinc-500" }, "Category"), /*#__PURE__*/
    React.createElement("div", { className: "mt-1 text-2xl font-bold text-zinc-900" }, categoryLabel(result.scoreData.total, result.scoreData.passed))), /*#__PURE__*/

    React.createElement("div", { className: "rounded-2xl bg-zinc-50 p-4 ring-1 ring-zinc-200" }, /*#__PURE__*/
    React.createElement("div", { className: "text-xs uppercase tracking-wide text-zinc-500" }, "Weakest Area"), /*#__PURE__*/
    React.createElement("div", { className: "mt-1 text-2xl font-bold text-zinc-900 capitalize" }, result.weakest))), /*#__PURE__*/



    React.createElement("div", { className: "grid gap-3 sm:grid-cols-2 xl:grid-cols-4" }, /*#__PURE__*/
    React.createElement("div", { className: "rounded-2xl bg-white p-4 ring-1 ring-zinc-200" }, /*#__PURE__*/React.createElement("div", { className: "text-xs text-zinc-500" }, "Run Points"), /*#__PURE__*/React.createElement("div", { className: "mt-1 text-lg font-semibold" }, result.scoreData.runPoints)), /*#__PURE__*/
    React.createElement("div", { className: "rounded-2xl bg-white p-4 ring-1 ring-zinc-200" }, /*#__PURE__*/React.createElement("div", { className: "text-xs text-zinc-500" }, "Push-up Points"), /*#__PURE__*/React.createElement("div", { className: "mt-1 text-lg font-semibold" }, result.scoreData.pushupPoints)), /*#__PURE__*/
    React.createElement("div", { className: "rounded-2xl bg-white p-4 ring-1 ring-zinc-200" }, /*#__PURE__*/React.createElement("div", { className: "text-xs text-zinc-500" }, "Sit-up Points"), /*#__PURE__*/React.createElement("div", { className: "mt-1 text-lg font-semibold" }, result.scoreData.situpPoints)), /*#__PURE__*/
    React.createElement("div", { className: "rounded-2xl bg-white p-4 ring-1 ring-zinc-200" }, /*#__PURE__*/React.createElement("div", { className: "text-xs text-zinc-500" }, "Remedial PT"), /*#__PURE__*/React.createElement("div", { className: "mt-1 text-lg font-semibold" }, result.scoreData.remedialRequired ? "YES" : "NO"))), /*#__PURE__*/


    React.createElement("div", { className: "rounded-2xl bg-zinc-50 p-4 ring-1 ring-zinc-200" }, /*#__PURE__*/
    React.createElement("div", { className: "text-sm font-semibold text-zinc-800" }, "Warm-up"), /*#__PURE__*/
    React.createElement("ul", { className: "mt-2 list-disc space-y-1 pl-5 text-sm text-zinc-700" }, /*#__PURE__*/
    React.createElement("li", null, "5 minute easy jog"), /*#__PURE__*/
    React.createElement("li", null, "Dynamic stretches"), /*#__PURE__*/
    React.createElement("li", null, "High knees, butt kicks, lunges, arm circles"))), /*#__PURE__*/



    React.createElement("div", { className: "grid gap-4 xl:grid-cols-3" }, /*#__PURE__*/
    React.createElement("div", { className: "rounded-2xl bg-white p-4 ring-1 ring-zinc-200" }, /*#__PURE__*/
    React.createElement("div", { className: "text-sm font-semibold text-zinc-800" }, "Run Block"), /*#__PURE__*/
    React.createElement("ul", { className: "mt-2 list-disc space-y-1 pl-5 text-sm text-zinc-700" },
    result.runWorkout.map((item, idx) => /*#__PURE__*/React.createElement("li", { key: idx }, item)))), /*#__PURE__*/


    React.createElement("div", { className: "rounded-2xl bg-white p-4 ring-1 ring-zinc-200" }, /*#__PURE__*/
    React.createElement("div", { className: "text-sm font-semibold text-zinc-800" }, "Push-up Block"), /*#__PURE__*/
    React.createElement("ul", { className: "mt-2 list-disc space-y-1 pl-5 text-sm text-zinc-700" },
    result.pushupWorkout.map((item, idx) => /*#__PURE__*/React.createElement("li", { key: idx }, item)))), /*#__PURE__*/


    React.createElement("div", { className: "rounded-2xl bg-white p-4 ring-1 ring-zinc-200" }, /*#__PURE__*/
    React.createElement("div", { className: "text-sm font-semibold text-zinc-800" }, "Core Block"), /*#__PURE__*/
    React.createElement("ul", { className: "mt-2 list-disc space-y-1 pl-5 text-sm text-zinc-700" },
    result.situpWorkout.map((item, idx) => /*#__PURE__*/React.createElement("li", { key: idx }, item))))), /*#__PURE__*/




    React.createElement("div", { className: "rounded-2xl bg-zinc-50 p-4 ring-1 ring-zinc-200" }, /*#__PURE__*/
    React.createElement("div", { className: "text-sm font-semibold text-zinc-800" }, "Cool-down"), /*#__PURE__*/
    React.createElement("ul", { className: "mt-2 list-disc space-y-1 pl-5 text-sm text-zinc-700" }, /*#__PURE__*/
    React.createElement("li", null, "5 minute walk"), /*#__PURE__*/
    React.createElement("li", null, "Stretch calves, quads, hamstrings, hip flexors, chest, shoulders")))))))));









}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render( /*#__PURE__*/React.createElement(RemedialPTCalculator, null));