import { useForm } from "react-hook-form";

const RaMenu = () => {
    const {
        handleSubmit: handleSubmit,
        reset: reset,
        register: register,
        getValues: getValues,
        formState: { errors: errors, isValid: isValid, isDirty },
      } = useForm({
        defaultValues: {
          ra: ``,
          password: ``,
        },
        mode: `onChange`,
      });

    const onsubmit = (data) => {
        console.log(data)
        reset()
    }
    
   
        return (
            <div className="px-10">
                <h2 className="text-3xl text-center">Alterar RA</h2>
                <p className="text-[#a0a0a0] text-center">Caso seu RA esteja errado, altere aqui.</p>
                <form className="mt-6 space-y-6" onSubmit={handleSubmit(onsubmit)}>
                    <label
                    htmlFor="ra"
                    className="relative block pt-3 overflow-hidden transition-all duration-200 bg-transparent border-b border-gray-200 focus-within:border-blue-600"
                    >
                        <input
                            type="text"
                            id="ra"
                            placeholder="RA"
                            {...register(`password`, { required: true})}
                            className="w-full h-8 p-0 placeholder-transparent bg-transparent border-none peer focus:border-transparent focus:outline-none focus:ring-0 sm:text-sm"
                        />

                        <span
                            className="absolute left-0 text-base text-white transition-all -translate-y-1/2 top-2 peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:text-xs"
                        >
                            Novo RA
                        </span>
                    </label>
                    <label
                    htmlFor="password"
                    className="relative block pt-3 overflow-hidden transition-all duration-200 bg-transparent border-b border-gray-200 focus-within:border-blue-600"
                    >
                        <input
                            type="password"
                            id="password"
                            placeholder="Senha"
                            {...register(`password`, { required: true})}
                            className="w-full h-8 p-0 placeholder-transparent bg-transparent border-none peer focus:border-transparent focus:outline-none focus:ring-0 sm:text-sm"
                        />

                        <span
                            className="absolute left-0 text-base text-white transition-all -translate-y-1/2 top-2 peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:text-xs"
                        >
                            Senha
                        </span>
                    </label>
                   
                    
                    <div className="flex items-center justify-center">
                        <button disabled={!isDirty || !isValid} className={`${isValid ? "border-white text-white" : 'border-[#59595b] text-[#59595b] '} px-4 py-2 text-sm uppercase font-medium border-2 `}>Alterar RA</button>
                    </div>
                </form>
            </div>
        )
    }

export default RaMenu