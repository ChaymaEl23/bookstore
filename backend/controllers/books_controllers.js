import Book from "../models/Book.js";

     export async function getAllBooks(req,res){
       const books=await Book.find().populate("category");
    res.json(books)
  }  

    export async function deleteBook(req,res){
    const id=req.params.id;
     const book=await Book.findByIdAndDelete(id)
    res.json("livre bien supprimé");
    }
    export async function addBook(req,res){
    let bookNew=req.body
    bookNew= await Book.create(bookNew);
    res.json(bookNew)
     }