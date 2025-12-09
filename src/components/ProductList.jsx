import { useState } from "react";

function ProductList({products , deleteProduct}) {
    return (
            <div>
                <h1>Liste des produits</h1>
                {products.length === 0 ? (
                    <p>Aucun produit disponible.</p>
                ) : (
                    <ul>
                        {products.map((p)=>(
                            <li key={p.id}>
                                {p.Nom} - Prix: {p.Prix} - Quantite: {p.Quantite}
                                <button onClick={() => deleteProduct(p.id)}>Supprimer</button>
                            </li>
                        ))}
                    </ul>
                )}
                    
            </div>
    )

}

export default ProductList;