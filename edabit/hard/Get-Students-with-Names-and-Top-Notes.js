// Get Students with Names and Top Notes

// https://edabit.com/challenge/GJD5x54NaFZwbtxQW

// Create a function that takes an array of objects like { name: "John", notes: [3, 5, 4] } and returns an array of objects like { name: "John", topNote: 5 }.

// If student has no notes (an empty array) then let's assume topNote: 0.

function getStudentsWithNamesAndTopNotes(students) {
  return students.map(({name, notes = undefined}) => ({
    name,
    topNote: Math.max(0, ...notes),
  }));
}

console.log(
  getStudentsWithNamesAndTopNotes([
    {name: "John", notes: [3, 5, 4]},
    {name: "Max", notes: [1, 4, 6]},
    {name: "Zygmund", notes: [1, 2, 3]},
  ]),
);
//   ➞ [
//     { "name": "John", "topNote": 5 },
//     { "name": "Max", "topNote": 6 },
//     { "name": "Zygmund", "topNote": 3 }
//   ]
