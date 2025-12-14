import {useState} from 'react';

function AddProduct({addProduct}){
    const [nom , setNom] = useState('');
    const [prix , setPrix] = useState('');
    const [quantite , setQuantite] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        
        addProduct({
            id : Date.now(), 
            Nom : nom, 
            Prix : prix, 
            Quantite : quantite});
        setNom('');
        setPrix('');
        setQuantite('');
    }
        return (
        <div className="bg-white shadow-lg p-6 rounded-xl">
                <h2 className="text-xl font-semibold mb-4">Ajouter un produit</h2>
                <form onSubmit={handleSubmit}  className="flex gap-3 flex-wrap">
                    <input 
                        type="text" 
                        placeholder="Le nom de produit"
                        className="border rounded-lg p-2 flex-1"
                        value={nom}
                        required
                        onChange={(e)=>setNom(e.target.value)}
                    />
                    <input 
                        type="number" 
                        placeholder="Le prix de produit"
                        className="border rounded-lg p-2 flex-1"
                        value={prix}
                        required
                        onChange={(e)=>setPrix(e.target.value)}
                    />
                    <input 
                        type="number" 
                        placeholder="La quantite de produit"
                        className="border rounded-lg p-2 flex-1"
                        value={quantite}
                        required
                        onChange={(e)=>setQuantite(e.target.value)}
                    />
                    <button type="submit" 
                                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
>
                        Ajouter Produit
                    </button>
                </form>   
        </div>
        );
}

export default AddProduct;