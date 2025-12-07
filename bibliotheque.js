
let books = [
 { id: 1, titre: "Clean Code", auteur: "R. Martin", prix: 250, stock: 12 },
 { id: 2, titre: "You Don't Know JS", auteur: "Kyle Simpson", prix: 180, stock: 5 },
 { id: 3, titre: "Eloquent JavaScript", auteur: "Marijn Haverbeke", prix: 150, stock: 0 }
 ];

 let somme=0;
 function addBook(titre, auteur, prix, stock){
    let max=books.length+1;
    let livre={
        id:max,
        titre:titre,
        auteur:auteur,
        prix:prix,
        stock:stock
    }
    books.push(livre);
}
 
function getBooksByAuthor(aut){
    
    let getbooks=books.filter(livre=>livre.auteur===aut);
    console.log(getbooks);
}

function valeurStock(){
    let somme=0;
    for(let i=0;i<(books.length);i++){
        somme+=(books[i].prix)*(books[i].stock);
    }
    return somme;
}

function updateStock(id,newStock){
    const book =books.find(book=>book.id==id);
        if(book){
            book.stock=newStock;
            return book;
        }
        return null;
}

function sortByPrice(){
    return books.sort(function(book1,book2){
        if(book1.prix<book2.prix)  return -1;
        if(book1.prix>book2.prix)  return 1;
        return 0;
    })
    //return books.sort((book1,book2)=>book1.prix-book2.prix);
}