import { useRef, useState } from 'react'

function ProductList({ products, deleteProduct, modifierProduct }) {
  const nom = useRef('');
  const prix = useRef(0);
  const quantite = useRef(0);
  const [idProductModifier, setId] = useState("")
  const [showForm, setShowForm] = useState("none")

  const handleSubmit = (e) => {
    e.preventDefault();
    modifierProduct({
      id: idProductModifier,
      Nom: nom.current.value,
      Prix: prix.current.value,
      Quantite: quantite.current.value
    });
    nom.current.value = ''
    prix.current.value = ''
    quantite.current.value = ''
    setShowForm("none")
  }

  return (
    <>
      <div className="bg-white shadow-lg p-6 rounded-xl mt-20">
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
                    Prix : <span className="font-medium">{p.Prix} $</span>
                  </p>
                  <p className="text-sm text-gray-600">
                    Quantité : <span className="font-medium">{p.Quantite}</span>
                  </p>
                </div>
                <div>
                  <button
                    onClick={() => {
                      setShowForm("block");
                      setId(p.id);
                      nom.current.value = p.Nom;
                      prix.current.value = p.Prix;
                      quantite.current.value = p.Quantite;
                    }}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
                  >
                    Modifier
                  </button>

                  <button
                    onClick={() =>{ 
                      if (window.confirm("Are U sure ?")){
                        deleteProduct(p.id)
                      }}
                    }
                    className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition ml-5"
                  >
                    Supprimer
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="fixed inset-5 ml-[30%]  flex justify-center items-center z-50 " style={{ display: showForm }}>
        <div className="bg-white p-6 rounded-xl w-96">
          <h3 className="text-lg font-semibold mb-4">Modifier le produit</h3>
          <form onSubmit={handleSubmit} className="space-y-3">
            <input
              ref={nom}
              type="text"
              placeholder="Le nom de produit"
              className="border rounded-lg p-2 w-full"
              required
            />
            <input
              ref={prix}
              type="number"
              placeholder="Le prix de produit"
              className="border rounded-lg p-2 w-full"
              required
            />
            <input
              ref={quantite}
              type="number"
              placeholder="La quantite de produit"
              className="border rounded-lg p-2 w-full"
              required
            />
            <div className="flex gap-2 justify-end">
              <button
                type="button"
                onClick={() => {
                  setShowForm("none");
                  nom.current.value = ''
                  prix.current.value = ''
                  quantite.current.value = ''

                }}
                className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition"
              >
                Annuler
              </button>
              <button
                type="submit"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
              >
                Modifier Produit
              </button>
            </div>
          </form>
        </div>
      </div>

    </>

  );
}

export default ProductList;

