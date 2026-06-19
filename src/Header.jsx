import AI_chefLogo from "./assets/AI_chef.png";

export default function Header() {
    return (
        <header>
            <img src={AI_chefLogo} alt="AI Chef" />
            <h1>AI Chef</h1>
        </header>
    );
}