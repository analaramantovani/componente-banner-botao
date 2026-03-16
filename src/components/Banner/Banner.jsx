import css from "./Banner.module.css";
export default function Banner() {
    return (
        <section className={css.banner}>
            <h2 className={css.logo}>DOAR+</h2>
            <h1 className={css.titulo}>Venha fazer a diferença e encontrar quem também faz!</h1>
            <p className={css.paragrafo}>Sempre quis contribuir mais nunca soube como? Acesse a Doar+ e doe agora!</p>
        </section>
    )
}