import { useRef } from 'react';

function AddProduct({ addProduct }) {
    const nom = useRef('');
    const prix = useRef(0);
    const quantite = useRef(0);

    const handleSubmit = (e) => {
        e.preventDefault();
        addProduct({
            id: Date.now(),
            Nom: nom.current.value,
            Prix: prix.current.value,
            Quantite: quantite.current.value
        });
        nom.current.value = ''
        prix.current.value = ''
        quantite.current.value = ''
    }
    return (
        <div className="bg-white shadow-lg p-6 rounded-xl mt-20">
            <h2 className="text-xl font-semibold mb-4">Ajouter un produit</h2>
            <form onSubmit={handleSubmit} className="flex gap-3 flex-wrap">
                <input
                    ref={nom} 
                    type="text"
                    placeholder="Le nom de produit"
                    className="border rounded-lg p-2 flex-1"
                    required
                />
                <input
                    ref={prix}
                    type="number"
                    placeholder="Le prix de produit"
                    className="border rounded-lg p-2 flex-1"
                    required
                />
                <input
                    ref={quantite}
                    type="number"
                    placeholder="La quantite de produit"
                    className="border rounded-lg p-2 flex-1"
                    required
                />
                <button
                    type="submit"
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                >
                    Ajouter Produit
                </button>
            </form>
        </div>
    );
}

export default AddProduct;