function Rapport({ products }) {
    const quantite = products.reduce(
        (s, p) => s + Number(p.Quantite), 0
    )
    const price = products.reduce(
        (s, p) => s + (Number(p.Prix) * Number(p.Quantite)), 0
    )
    return (
        <div className=" bg-gradient-to-br flex items-center justify-center  ">
            <div className="bg-white rounded-2xl shadow-xl max-w-sm overflow-hidden hover:shadow-2xl transition-shadow duration-300 mt-20">

                <div className="p-6">
                    <h2 className="text-2xl font-bold text-slate-800 mb-2">
                        Quantite Total
                    </h2>

                    <p className="text-slate-600 font-bold leading-relaxed mb-4">
                        {quantite}
                    </p>
                    <div className="  items-center justify-between   border-t border-slate-200">
                        <h2 className="text-2xl font-bold text-slate-800 mb-2">
                            Prix Total 
                        </h2>

                        <p className="text-slate-700 font-bold leading-relaxed mb-4">
                            {price} Mad
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Rapport; 