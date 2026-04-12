import { Link } from "react-router-dom"

function BookEditPage(){

 return ( 
 <>
 <h1>la page de modification d'un produit</h1> 
 <Link to={'/books'}>Retour</Link>
 </>
 )
}

export default BookEditPage