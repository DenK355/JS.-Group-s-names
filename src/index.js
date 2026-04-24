'use strict'

function checkGroup(arr){

    const reg = /^\b([F][MED]|[f][med])\B20[0-2][0-9](-\d+)?$/g;

    for(let i = 0; i < arr.length; i++){

        const str = arr[i];

        if(reg.test(str)){
            console.log(`Success ${str}`);
            continue;
        }
        console.log(`Error ${str}`);

    } 

}


const arrGroups = [
    'FE2021-5',
    'Fe2020-2',
    'FD2021',
    'fD2022-1',
    'FE2020-3',
    'FD2020/2',
    'fe2021-3',
    'FD2020$5',
    'FE2008-52',
    'FU2008-3',
    'Fm2008-23',
    'FM2022-1',
    'FM1990-1',
    'Fd2022-87',
    'fE2008',
    'FM1999-1',
    'FS2022-2',
    'FD2025-'
    ];

checkGroup(arrGroups);
