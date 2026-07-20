import React, { lazy } from 'react';
import { NoLazy } from '../01-lazyload/pages/NoLazy';

type JSXComponent = () => JSX.Element;

interface Route {
    path: string;
    Component: React.LazyExoticComponent<JSX.Element> | JSXComponent;
    name: string;
    children?: Route[]
}

//const LazyPage2 = lazy( () => import(/* webpackChunkName: "LazyPage2" */'../01-lazyload/pages/LazyPage2'));
//const LazyPage3 = lazy( () => import(/* webpackChunkName: "LazyPage3" */'../01-lazyload/pages/LazyPage3'));
//const LazyPage1 = lazy( () => import(/* webpackChunkName: "LazyPage1" */'../01-lazyload/pages/LazyPage1'));

export const routes: Route[] = [
    {
        path: '/lazy1',
        Component: lazy( () => import(/* webpackChunkName: "LazyPage2" */'../01-lazyload/layout/LazyLayout')),
        name: 'LazyLoading Nested '
    },
    {
        path: '/no-lazy',
        Component: NoLazy,
        name: 'No Lazy loading'
    }
 
]