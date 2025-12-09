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
                <form onSubmit={handleSubmit}>
                    <input 
                        type="text" 
                        placeholder="Le nom de produit"
                        value={nom}
                        onChange={(e)=>setNom(e.target.value)}
                    />
                    <input 
                        type="number" 
                        placeholder="Le prix de produit"
                        value={prix}
                        onChange={(e)=>setPrix(e.target.value)}
                    />
                    <input 
                        type="number" 
                        placeholder="La quantite de produit"
                        value={quantite}
                        onChange={(e)=>setQuantite(e.target.value)}
                    />
                    <button type="submit">Ajouter Produit</button>
                </form>   
        );
}

export default AddProduct;