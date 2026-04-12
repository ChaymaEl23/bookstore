import { Link } from "react-router-dom"

function BookDetailPage(){
    return ( 
     <>
      <h1> la page detail d'un produits</h1>
      <Link to={'/books'}>Retour</Link>
    </>
    

    )
}
export default BookDetailPage