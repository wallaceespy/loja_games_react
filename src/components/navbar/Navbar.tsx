//import { useContext, useState } from "react";
import { Link } from "react-router-dom";
//import { AuthContext } from "../../contexts/AuthContext";
import { MdGames } from "react-icons/md";
import { FaShoppingCart, FaUser } from "react-icons/fa";
import { FiSearch } from "react-icons/fi";
import { useState } from "react";

function Navbar() {
    //const { usuario } = useContext(AuthContext);
    const [busca, setBusca] = useState('');

    return (
        <>
            <div className='w-full flex justify-center py-4 bg-slate-800 text-white'>
                <div className="container flex justify-between items-center gap-4 text-lg mx-8">

                    <Link to='/home' className="text-2xl font-bold flex items-center gap-2 whitespace-nowrap">
                        <MdGames size={28} />
                        Loja de Games
                    </Link>

                    <div className="flex items-center bg-white rounded overflow-hidden w-full max-w-xl">
                        <input
                            type="text"
                            placeholder="Pesquisar..."
                            value={busca}
                            onChange={(e) => setBusca(e.target.value)}
                            className="w-full px-4 py-2 text-slate-800 outline-none text-sm"
                        />
                        <button className="bg-teal-500 hover:bg-teal-600 px-4 py-2">
                            <FiSearch size={18} />
                        </button>
                    </div>

                    <div className='flex items-center gap-4 whitespace-nowrap'>
                        <Link to='/produtos' className='hover:underline'>Produtos</Link>
                        <Link to='/categorias' className='hover:underline'>Categorias</Link>
                        <Link to='/cadastrarcategoria' className='hover:underline'>Cadastrar Categoria</Link>
                        <Link to='/perfil' className='hover:underline flex items-center gap-1'>
                            <FaUser size={16} />
                            Perfil
                        </Link>
                        <Link to='/carrinho' className='hover:underline'>
                            <FaShoppingCart size={20} />
                        </Link>
                    </div>

                </div>
            </div>
        </>
    )
}

export default Navbar