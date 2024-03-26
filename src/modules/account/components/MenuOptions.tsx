import PasswordMenu from "./Password"
import DadosMenu from "./Dados"
import RaMenu from "./RA"


const MenuOptions = ({selected}) => {

    if (selected === `dados`) {
       return <DadosMenu />
    }

    if (selected === `senha`) {
        return <PasswordMenu />
    }

    if (selected === `email`) {
        return <div>Não disponível no momento</div>
    }

    if (selected === `ra`) {
        return <RaMenu />
    }

    return (
        <div></div>
    )
}

export default MenuOptions