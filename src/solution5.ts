interface IBook {
  title: string;
  author: string;
  publishedYear: number;
}

const toggleReadStatus = (book: IBook) => {
  return {
    ...book,
    isRead: true,
  };
};

const myBook: IBook = {
  title: "TypeScript Guide",
  author: "Jane Doe",
  publishedYear: 2024,
};
console.log(toggleReadStatus(myBook));
