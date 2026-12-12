export type MenuType = {
  name: string;
  path: string;
  subMenu:
  | {
    name: string;
    path: string | null;
    open_in_new_tab?: boolean;
    subMenu?: {
      name: string;
      path: string | null;
      open_in_new_tab?: boolean;
    }[],
  }[]
  | null;
};

export const Menu: MenuType[] = [
  {
    name: "Home",
    path: "/",
    subMenu: null,
  },
  {
    name: "About",
    path: "/about",
    subMenu: null,
  },
  {
    name: "Events",
    path: "/events",
    subMenu: [
      {
        name: "Events 2026",
        path: "/events",
      },
      {
        name: "Events 2027",
        path: "/events/2027",
      },
    ],
  },
  // {
  //     name: "Membership",
  //     path: "/membershop"
  // },
  {
    name: "Public Awareness",
    path: "/public-health-awareness",
    subMenu: null,
  },
  {
    name: "NZUSICON",
    path: "#",
    subMenu: [
      {
        name: "Submit Abstract",
        path: null,
      },
      {
        name: "Submission Guidelines",
        path: "/abstracts-2026/guidelines",
      },
      {
        name: "NZUSICON '27",
        path: "https://icsglobalevents.com/demo/NZUSICON-2027/",
        open_in_new_tab: true,
      },
      {
        name: "Scientific Programs & Selected Abstracts '26",
        path: "/scientific-programs-and-selected-abstracts",
      },
    ],
  },
  {
    name: "Blogs & News",
    path: "/blogs-and-news",
    subMenu: null,
  },
  {
    name: "NZI YouTube",
    path: "https://www.youtube.com/@nzusioffice7256",
    subMenu: null,
  },
  {
    name: "Resources",
    path: "#",
    subMenu: [
      {
        name: "Bidding",
        path: null,
        open_in_new_tab: false,
        subMenu: [
          {
            name: "Bidding Proforma",
            path: "/files/NZUSICON_Bidding_Proforma.pdf",
            open_in_new_tab: true
          },
          {
            name: "Bidding Form",
            path: "/files/NZUSI_Bidding_Form.pdf",
            open_in_new_tab: true
          },
          {
            name: "MOU",
            path: "/files/MOU_Bidding.pdf",
            open_in_new_tab: true
          },
        ]
      },
      {
        name: "Membership Form",
        path: "/files/NZUSI-MEMBERSHIP-APPLICATION-FORM.pdf",
        open_in_new_tab: true
      },
      {
        name: "NZUSICON Form",
        path: "/files/NZ-USICON-REGISTRATION-FORM.pdf",
        open_in_new_tab: true
      },
      {
        name: "Elections Nomination Form",
        path: "/files/Nomination_Form.pdf",
        open_in_new_tab: false
      },
      {
        name: "Fellowship Form",
        path: "/files/App_Form_For_Fellowships.pdf",
        open_in_new_tab: true
      },
      {
        name: "Duscon Awards Form",
        path: "/files/App_Form_For_Duscon_Awards.pdf",
        open_in_new_tab: true
      },
    ],
  },
];
