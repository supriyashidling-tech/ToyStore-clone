import React from 'react'
import { Link } from "react-router-dom";

function Navbar(){
    return(
        <nav style={styles.nav}>
            <h1>🧸 Toy Store</h1>
            <div style={styles.links}>
                <Link to="/" style={styles.link}>Home</Link>
                <Link to="/products" style={styles.link}>Toys</Link>
            </div>
        </nav>
    )
}

const styles = {
    nav:{
        display: "flex",
        justifyContent: "space-between",
        background: "#1E293B",
        alignItems: "center",
        padding: "15px 40px",
        color: "#fff",
        
    },
    links:{display: "flex", gap: "20px"},
    link:{color: "#fff", textDecoration: "none", fontWeight: "500"}

}
export default Navbar