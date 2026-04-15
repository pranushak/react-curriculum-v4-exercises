function SnackList() {
  const snacks = [
    { name: 'Chips', rank: 5 },
    { name: 'Chocolate', rank: 2 },
    { name: 'Popcorn', rank: 3 },
    { name: 'Ice Cream', rank: 1 },
    { name: 'Cookies', rank: 4 },
  ];

  const sortedSnacks = snacks.toSorted((a, b) => a.rank - b.rank);

  return (
    <ol>
      {sortedSnacks.map((snack, index) => (
        <li key={index}>
          #{snack.rank} - {snack.name}
        </li>
      ))}
    </ol>
  );
}

export default SnackList;
