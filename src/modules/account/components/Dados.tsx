const DadosMenu = () => {
    return (
        <div className="px-10 space-y-4">
            <h2 className="text-3xl text-center">Dados</h2>
            <div>
                <span className="flex items-center text-base text-gray-400">Nome</span>
                <p className="text-lg">Cauli Vilela Ferreira</p>
            </div>
            <div>
                <span className="flex items-center text-base text-gray-400">Username</span>
                <p className="text-lg">coquizin</p>
            </div>
            <div>
                <span className="flex items-center text-base text-gray-400">Email</span>
                <p className="text-lg">cauli.vilela@live.com</p>
            </div>
            <div className="flex justify-between w-full gap-6">
                <div>
                    <span className="flex items-center text-base text-gray-400">Time</span>
                    <p className="text-lg">GPDA</p>
                </div>
                <div>
                    <span className="flex items-center text-base text-gray-400">Cargo</span>
                    <p className="text-lg">Coordenador</p>
                </div>
                <div>
                    <span className="flex items-center text-base text-gray-400">Área</span>
                    <p className="text-lg">TI</p>
                </div>
            </div>
            <div>
                <span className="flex items-center text-base text-gray-400">RA</span>
                <p className="text-lg">11202020041</p>
            </div>
        </div>
    )
}

export default DadosMenu