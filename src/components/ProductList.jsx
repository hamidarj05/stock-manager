import { useState } from "react";

function ProductList({ products, deleteProduct }) {
  return (
    <div className="bg-white shadow-lg p-6 rounded-xl">
      <h2 className="text-xl font-semibold mb-4">Liste des produits</h2>
      
      {products.length === 0 ? (
        <p className="text-gray-500">Aucun produit ajouté.</p>
      ) : (
        <ul className="space-y-3">
          {products.map((p) => (
            <li
              key={p.id}
              className="flex justify-between items-center p-4 bg-gray-100 rounded-lg"
            >
              <div>
                <p className="font-semibold text-gray-800">{p.Nom}</p>
                <p className="text-sm text-gray-600">
                  Prix : <span className="font-medium">{p.Prix} MAD</span>
                </p>
                <p className="text-sm text-gray-600">
                  Quantité : <span className="font-medium">{p.Quantite}</span>
                </p>
              </div>

              <button
                onClick={() => deleteProduct(p.id)}
                className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
              >
                Supprimer
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ProductList;

 