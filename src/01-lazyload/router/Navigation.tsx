import React from 'react'
import { Link, useRouteMatch } from 'react-router-dom'

export const Navigation = () => {

const { path, url } = useRouteMatch();

  return (
    <>
    <h2>LazyLayout Pages</h2>
        <ul>
            <li>
                <Link to={`${ url }/lazy1`}>Lazy Page 1</Link>
            </li>
            <li>
                <Link to={`${ url }/lazy2`}>Lazy Page 2</Link>
            </li>
            <li>
                <Link to={`${ url }/lazy3`}>Lazy Page 3</Link>
            </li>

        </ul>
    </>
  )
}
