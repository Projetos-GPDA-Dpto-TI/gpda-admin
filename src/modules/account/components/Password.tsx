import { getStrengthPassword } from "@account/hooks/useUpdateAccount";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

const PasswordMenu = () => {
    const {
        handleSubmit: handleSubmitPassword,
        reset: resetPassword,
        register: registerPassword,
        getValues: getPasswordValues,
        formState: { errors: errorsPassword, isValid: isValidPassword, isDirty },
      } = useForm({
        defaultValues: {
          password: ``,
          newPassword: ``,
          rePassword: ``,
        },
        mode: `onChange`,
      });

    const onsubmitPassword = (data) => {
        console.log(data)
        resetPassword()
    }

    const [strengthPassword, setStrengthPassword] = useState({
        colors: `#59595b`,
        strength: 0
    });
    const [advice, setAdvice] = useState(`Use ao menos 6 caracteres`)

   useEffect(() => {
        resetPassword()
    }, [])
    
    const onChangePasswords = () => {
        const { newPassword, rePassword } = getPasswordValues();

        if (newPassword.length < 6) {
            setStrengthPassword({
                colors: `#59595b`,
                strength: 0
            });
            return;
        }
        
        if (newPassword !== rePassword) {
            setStrengthPassword({
                colors: `#59595b`,
                strength: 0
            });
            return;
        }
        
        const result = getStrengthPassword(newPassword);
        console.log(result)
        setStrengthPassword({
            colors: result.colors,
            strength: result.strength
        });
    }

    const colorsPassword = () => {
        if (strengthPassword.strength === 1) {
            return (
                <div className="flex items-center gap-1">
                    <div className={`w-5 h-1 bg-[#fca5a5]`}></div>
                    <div className={`w-5 h-1 bg-[#59595b]`}></div>
                    <div className={`w-5 h-1 bg-[#59595b]`}></div>
                </div>
            )
        }
        if (strengthPassword.strength === 2) {
            return (
                <div className="flex items-center gap-1">
                    <div className={`w-5 h-1 bg-[#fcd34d]`}></div>
                    <div className={`w-5 h-1 bg-[#fcd34d]`}></div>
                    <div className={`w-5 h-1 bg-[#59595b]`}></div>
                </div>
            )
        }
        if (strengthPassword.strength === 3) {
            return (
                <div className="flex items-center gap-1">
                    <div className={`w-5 h-1 bg-[#8ddc9e]`}></div>
                    <div className={`w-5 h-1 bg-[#8ddc9e]`}></div>
                    <div className={`w-5 h-1 bg-[#8ddc9e]`}></div>
                </div>
            )
        }

        return (
            <div className="flex items-center gap-1">
                <div className={`w-5 h-1 bg-[#59595b]`}></div>
                <div className={`w-5 h-1 bg-[#59595b]`}></div>
                <div className={`w-5 h-1 bg-[#59595b]`}></div>
            </div>
        )
    }

    const smallAdivce = () => {
        if (getPasswordValues().newPassword.length < 6 || getPasswordValues().rePassword.length < 6) {
            return 'Use ao menos 6 caracteres'
        }

        if (strengthPassword.strength === 1) {
            return 'Senha fraca'
        }

        if (strengthPassword.strength === 2) {
            return 'Senha média'
        }

        if (strengthPassword.strength === 3) {
            return 'Senha forte'
        }

        if (getPasswordValues().newPassword !== getPasswordValues().rePassword) {
            return 'As senhas não coincidem'
        }

        return 'Use ao menos 6 caracteres'
    }

    
   
        return (
            <div className="px-10">
                <h2 className="text-3xl text-center">Alterar Senha</h2>
                <p className="text-[#a0a0a0] text-center">Escolha uma senha única para manter sua conta segura</p>
                <form className="mt-6 space-y-6" onSubmit={handleSubmitPassword(onsubmitPassword)}>
                    <label
                    htmlFor="acutal-password"
                    className="relative block pt-3 overflow-hidden transition-all duration-200 bg-transparent border-b border-gray-200 focus-within:border-blue-600"
                    >
                        <input
                            type="password"
                            id="acutal-password"
                            placeholder="Senha Atual"
                            {...registerPassword(`password`, { required: true})}
                            className="w-full h-8 p-0 placeholder-transparent bg-transparent border-none peer focus:border-transparent focus:outline-none focus:ring-0 sm:text-sm"
                        />

                        <span
                            className="absolute left-0 text-base text-white transition-all -translate-y-1/2 top-2 peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:text-xs"
                        >
                            Senha Atual
                        </span>
                    </label>
                    <label
                    htmlFor="new-password"
                    className="relative block pt-3 overflow-hidden transition-all duration-200 bg-transparent border-b border-gray-200 focus-within:border-blue-600"
                    >
                        <input
                            type="password"
                            id="new-password"
                            placeholder="Nova Senha"
                            {...registerPassword(`newPassword`, { required: true, onChange: () => {onChangePasswords(); setAdvice(smallAdivce())}, minLength: 6 })}
                            className="w-full h-8 p-0 placeholder-transparent bg-transparent border-none peer focus:border-transparent focus:outline-none focus:ring-0 sm:text-sm"
                        />

                        <span
                            className="absolute left-0 text-base text-white transition-all -translate-y-1/2 top-2 peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:text-xs"
                        >
                            Nova Senha
                        </span>
                    </label>
                    <label
                    htmlFor="re-password"
                    className="relative block pt-3 overflow-hidden transition-all duration-200 bg-transparent border-b border-gray-200 focus-within:border-blue-600"
                    >
                        <input
                            type="password"
                            id="re-password"
                            placeholder="Redigite a Senha"
                            {...registerPassword(`rePassword`, { required: true, onChange: () => {onChangePasswords(); setAdvice(smallAdivce())}, minLength: 6 })}
                            className="w-full h-8 p-0 placeholder-transparent bg-transparent border-none peer focus:border-transparent focus:outline-none focus:ring-0 sm:text-sm"
                        />

                        <span
                            className="absolute left-0 text-base text-white transition-all -translate-y-1/2 top-2 peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:text-xs"
                        >
                            Redigite a Senha
                        </span>
                    </label>
                    <div className="flex items-center justify-between">
                        <p className="text-sm text-[#a0a0a0]">
                            {advice}
                        </p>
                        {colorsPassword()}
                    </div>
                    <div className="flex items-center justify-center">
                        <button disabled={!isDirty || !isValidPassword} className={`${isValidPassword ? "border-white text-white" : 'border-[#59595b] text-[#59595b] '} px-4 py-2 text-sm uppercase font-medium border-2 `}>Alterar Senha</button>
                    </div>
                </form>
            </div>
        )
    }

export default PasswordMenu