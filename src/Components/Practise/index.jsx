const familyData = [
  {
    name: "Grandfather",
    father: "1",
    mother: "2",
    children: [
      {
        name: "Father",
        father: "3",
        mother: "4",
        children: [
          {
            name: "Child 1",
            father: "5",
            mother: "6",
            children: [],
          },
        ],
      },
    ],
  },
  {
    name: "Another Grandfather",
    father: "7",
    mother: "8",
    children: [
      {
        name: "Another Father",
        father: "9",
        mother: "10",
        children: [
          {
            name: "Child A",
            father: "Another Father",
            mother: "Another Mother",
            children: [],
          },
        ],
      },
    ],
  },
];

export function Practise() {
  function findFamilyMembers(familyData) {
    // const members = [];
    for (let member of familyData) {
      familyData.push(member.father, member.mother);
      if (member.children.length > 0) {
        familyData.push(...findFamilyMembers(member.children));
      }
    }
    return familyData;
  }
  const members = findFamilyMembers(familyData);
  console.log(familyData);

  return (
    <div>
      <h1>Practise</h1>
      {members.map((item) => (
        <p>{item}</p>
      ))}
    </div>
  );
}
