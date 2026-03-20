// 18 High Risk Construction Work (HRCW) categories from Schedule 3 of WHS Regulations
// These must be assessed for every SWMS

export interface HrcwDefinition {
  id: number;
  name: string;
  description: string;
}

export const HRCW_CATEGORIES: HrcwDefinition[] = [
  {
    id: 1,
    name: 'Work at Heights',
    description: 'Construction work that involves a risk of a person falling more than 2 metres',
  },
  {
    id: 2,
    name: 'Telecommunications Tower Work',
    description: 'Construction work carried out on a telecommunication tower',
  },
  {
    id: 3,
    name: 'Demolition of Load-bearing Structure',
    description: 'Demolition of an element of a structure that is load-bearing or otherwise related to the physical integrity of the structure',
  },
  {
    id: 4,
    name: 'Disturbance of Asbestos',
    description: 'Construction work that involves disturbance of asbestos',
  },
  {
    id: 5,
    name: 'Structural Alterations Requiring Temporary Support',
    description: 'Construction work that involves structural alterations or repairs that require temporary support to prevent collapse',
  },
  {
    id: 6,
    name: 'Work in Confined Space',
    description: 'Construction work that is carried out in or near a confined space',
  },
  {
    id: 7,
    name: 'Work in Shaft or Trench Deeper than 1.5m',
    description: 'Construction work that is carried out in or near a shaft or trench with a depth greater than 1.5 metres or a tunnel',
  },
  {
    id: 8,
    name: 'Work Using Explosives',
    description: 'Construction work that involves the use of explosives',
  },
  {
    id: 9,
    name: 'Work Near Pressurised Gas Distribution Main',
    description: 'Construction work that is carried out on or near pressurised gas distribution mains or piping',
  },
  {
    id: 10,
    name: 'Work Near Energised Electrical Installation',
    description: 'Construction work that is carried out near energised electrical installations or services',
  },
  {
    id: 11,
    name: 'Work in an Area with Contaminated or Flammable Atmosphere',
    description: 'Construction work that is carried out in an area that may have a contaminated or flammable atmosphere',
  },
  {
    id: 12,
    name: 'Tilt-up or Precast Concrete',
    description: 'Construction work that involves tilt-up or precast concrete',
  },
  {
    id: 13,
    name: 'Work Near Traffic',
    description: 'Construction work that is carried out on or near a road or rail corridor that is in use',
  },
  {
    id: 14,
    name: 'Work Near Energised Train Lines',
    description: 'Construction work that is carried out in an area at a workplace where there is movement of powered mobile plant',
  },
  {
    id: 15,
    name: 'Diving Work',
    description: 'Construction work that involves diving work',
  },
  {
    id: 16,
    name: 'Work on or Near Artificial Lighting Installation',
    description: 'Construction work that involves work on or near artificial lighting installations or power lines that are live',
  },
  {
    id: 17,
    name: 'Work Involving a Structural Steel Element',
    description: 'Construction work that involves the erection or dismantling of a formwork or false work',
  },
  {
    id: 18,
    name: 'Work Using Powered Mobile Plant',
    description: 'Construction work that involves the use of powered mobile plant on or near a public road',
  },
];
