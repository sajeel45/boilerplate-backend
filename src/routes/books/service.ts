import httpStatus from 'http-status';
import ApiError from '../../utils/ApiError';
import Book, { IBook } from '../../models/book.model';

export const addBook = async (bookBody: any): Promise<IBook> => {
  return Book.create(bookBody);
};

export const queryBooks = async (filter: any, options: any): Promise<IBook[]> => {
  const books = await Book.paginate(filter, options);
  return books;
};

export const getBookById = async (id: string): Promise<IBook | null> => {
  return Book.findById(id);
};

export const updateBookById = async (bookId: string, updateBody: any): Promise<IBook | null> => {
  const book = await getBookById(bookId);
  if (!book) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Book not found');
  }
  Object.assign(book, updateBody);
  await book.save();
  return book;
};

export const deleteBookById = async (bookId: string): Promise<IBook | null> => {
  const book = await Book.findById(bookId);
  if (!book) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Book not found');
  }
  await book.deleteOne();
  return book;
};
