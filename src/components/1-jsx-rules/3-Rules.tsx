const Rules = () => {
  return <h1>JSX RULES</h1>;

  // 1. Tidak boleh return 2 Object
  // ❌ Salah:
  //   return(
  //     <h1>Hello Dunia</h1>
  //     <p>Hello Dunia</p>
  //   )

  // ✅ Benar:
  return (
    <div>
      <h1>Hello Dunia</h1>
      <p>Hello Dunia</p>
    </div>
  );

  // 2. Gunakan kurung kurawal {} untuk memasuki Typescript/Javascript
  const name = 'Ucup';
  return <p>Hello, {name}</p>;

  // 3. class attribute → className di react
  return <p className="text"></p>;

  // 4. Inline style harus object
  return <p style={{ color: 'red', fontSize: '16px' }}></p>;

  // 5. Semua tag harus ditutup (</>)
  return (
    <div>
      <img src="" alt="" />
      <p></p>
    </div>
  );
};

export default Rules;
