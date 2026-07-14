import React from 'react'

function Footer(){
    return(
        <footer style={styles.footer}>
            <p>🧸 2026 Toy Store. All rights reserved. | Making childhood fun!</p>
        </footer>
    )
}

const styles={
    footer: {
        textAlign: "center",
        padding: "20px",
        background: "#1E293B",
        color: "white",
        height: "15vh"
    }
}

export default Footer