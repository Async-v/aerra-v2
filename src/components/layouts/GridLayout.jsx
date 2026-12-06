import React from 'react'

const GridLayout = ({ children, className, id }) => {


    return (
        <section
            id={id}
            className={`grid-layout ${className}`}
        >
            {children}
        </section>
    )
}

export default GridLayout