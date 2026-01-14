export type Coord = {
  latitude: number;
  longitude: number;
};

export type Faculdade = {
  id: string;
  nome: string;
  rota: Coord[];
};

export const faculdades: Faculdade[] = [
  {
    id: "una",
    nome: "UNA",
    rota: [
      { latitude: -19.460357809215676, longitude: -44.241414321437304 },
      { latitude: -19.46066951006829, longitude: -44.24082524029431 },
      { latitude: -19.460957813014804, longitude: -44.240793053787115 },
      { latitude: -19.460922407417407, longitude: -44.240782324951375 },
      { latitude: -19.461160130565908, longitude: -44.24107736793405 },
      { latitude: -19.461423143004968, longitude: -44.24107200351617 },
      { latitude: -19.461848008351463, longitude: -44.24087888447298 },
      { latitude: -19.46265727262442, longitude: -44.24182302201 },
      { latitude: -19.46271085727255, longitude: -44.241872027278255 },
      { latitude: -19.46310537199793, longitude: -44.242097332828656 },
      { latitude: -19.463051884457094, longitude: -44.24393162651921 },
      { latitude: -19.464180534491476, longitude: -44.24328951590929 }, // Pt
      { latitude: -19.46462674957633, longitude: -44.24301975373625 },
      { latitude: -19.46468365012547, longitude: -44.24286552672505 },
      { latitude: -19.46571782780407, longitude: -44.243341246594824 },
      { latitude: -19.466125986136912, longitude: -44.24316545860584 }, // Pt
      { latitude: -19.467338972906898, longitude: -44.24259534518369 }, // Pt
      { latitude: -19.469831111681835, longitude: -44.24140315093598 }, // Pt
      { latitude: -19.470822051241473, longitude: -44.24089116153965 }, // Pt
      { latitude: -19.471370561834114, longitude: -44.24208575769209 }, // Pt
      { latitude: -19.472594317498682, longitude: -44.24429434043715 }, // Pt
      { latitude: -19.471006155671162, longitude: -44.24493124524229 }, // Pt
      { latitude: -19.471227380594247, longitude: -44.246512440859235 }, // Pt
      { latitude: -19.472804344808797, longitude: -44.2506887416804 }, // Pt
      { latitude: -19.47363850286178, longitude: -44.25143719523704 }, // Pt
      { latitude: -19.474392414751275, longitude: -44.25201911735474 },
      { latitude: -19.475039776367137, longitude: -44.25311345859954 }, // Pt
      { latitude: -19.473866431533835, longitude: -44.2536445359961 }, // Pt
      { latitude: -19.4740209579316, longitude: -44.25468427679259 }, // Pt
      { latitude: -19.474413577872376, longitude: -44.25599036687171 }, // Pt
      { latitude: -19.474792971863394, longitude: -44.25739158990841 }, // Pt
      { latitude: -19.475190552883273, longitude: -44.25864679274011 }, // Pt
    ],
  },
  {
    id: "unifem",
    nome: "UNIFEM",
    rota: [
      { latitude: -19.460357809215676, longitude: -44.241414321437304 },
      { latitude: -19.46066951006829,       longitude: -44.24082524029431 },
      { latitude: -19.460957813014804,      longitude: -44.240793053787115 },
      { latitude: -19.461160130565908,      longitude: -44.24107736793405 },
      { latitude: -19.461423143004968,      longitude: -44.24107200351617 },
      { latitude: -19.461848008351463,      longitude: -44.24087888447298 },
      { latitude: -19.46265727262442,       longitude: -44.24182302201 },
      { latitude: -19.46271085727255,       longitude: -44.241872027278255 },
      { latitude: -19.46310537199793,       longitude: -44.242097332828656 },
      { latitude: -19.463051884457094,      longitude: -44.24393162651921 },
      { latitude: -19.464174217373383,      longitude: -44.24330525293914 },   // Ponto 2
      { latitude: -19.46462674957633,       longitude: -44.24301975373625 },
      { latitude: -19.46468365012547,       longitude: -44.24286552672505 },
      { latitude: -19.46571782780407,       longitude: -44.243341246594824 },
      { latitude: -19.467381292959985,      longitude: -44.24258638653861 },   // Ponto 4
      { latitude: -19.469832907893476,      longitude: -44.24142089498256 },   // Ponto 5
      { latitude: -19.47088505485426,       longitude: -44.24110464499268 },   // Ponto 6
      { latitude: -19.471370561834114,      longitude: -44.24208575769209 },   // Ponto 7
      { latitude: -19.472198457761078,      longitude: -44.24368337154495 },   // Ponto 8
      { latitude: -19.472564983217918,      longitude: -44.24428152405622 },
      { latitude: -19.471193969859765,      longitude: -44.24481532020506 },   // Ponto 9
      { latitude: -19.47132549857777,       longitude: -44.24670716173255 },   // Ponto 10
      { latitude: -19.47216734173203,       longitude: -44.24885288417179 },   // Ponto 11
      { latitude: -19.473665804680433,      longitude: -44.25141680573955 },   // Ponto 12
      { latitude: -19.474887111169238,      longitude: -44.252835675514845 },  // Ponto 13
      { latitude: -19.474024073191348,      longitude: -44.253597683123694 },  // Ponto 14
      { latitude: -19.474133990697,         longitude: -44.254649249992674 },  // Ponto 15
      { latitude: -19.47450619250538,       longitude: -44.25596666054674 },   // Ponto 16
      { latitude: -19.47493658954778,       longitude: -44.25735577276465 },   // Ponto 17
      { latitude: -19.475288639530508,      longitude: -44.258609001062595 },  // Ponto 18
      { latitude: -19.475983016536393,      longitude: -44.26041374958017 },   // Ponto 19
      { latitude: -19.476680317073896,      longitude: -44.26173017792667 },   // Ponto 20
      { latitude: -19.47775885255019,       longitude: -44.26205154679238 },   // Ponto 21
      { latitude: -19.479662421219224,      longitude: -44.26138368259767 },   // Ponto 22
      { latitude: -19.481180348336302,      longitude: -44.26104701128165 },   // Ponto 23
      { latitude: -19.481885667972367,      longitude: -44.26171030302012 },   // Ponto 24
      { latitude: -19.482441939726858,      longitude: -44.26295773516203 },   // Ponto 25
      { latitude: -19.4827521352618,        longitude: -44.26383821164144 },   // Ponto 26
      { latitude: -19.483251700164296,      longitude: -44.265265098058016 },  // Ponto 27
      { latitude: -19.483245273956815,      longitude: -44.265265098058016 },  // Ponto 28
      { latitude: -19.48248989067895,       longitude: -44.26588601770707 },    // Ponto 29
      { latitude: -19.48248989067895,       longitude: -44.26588601770707 },    // Ponto 30
      { latitude: -19.48255688470481,       longitude: -44.26685659276452 },    // Unifemm - Ponto 31
    ],
  },
  { 
    id: "athenas",
    nome: "Athenas",
    rota: [
       { latitude: -19.456, longitude: -44.246 },
       { latitude: -19.470, longitude: -44.230 },
       { latitude: -19.475, longitude: -44.225 },
    ],
    },
    {
    id: "facsete",
    nome: "Facsete",
    rota: [
        { latitude: -19.456, longitude: -44.246 },
        { latitude: -19.455, longitude: -44.260 },
        { latitude: -19.452, longitude: -44.265 },
    ],
    },
  // 👉 novas faculdades entram aqui
];
