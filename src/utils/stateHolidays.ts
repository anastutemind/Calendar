/** Government holiday lists that come with the app, one for each state and year, as the state announced them. */
export interface StateList { state: string; year: number; csv: string }

export const STATE_LISTS: StateList[] = [
  // General Administration Department, notification 37/7/2026-GAD-III/4888 of 2 November 2026.
  // https://www.goa.gov.in/wp-content/uploads/2026/11/List-of-Holidays-for-the-year-2027.pdf
  { state: 'Goa', year: 2027, csv: `date,name,type,note
2027-01-01,New Year Day,Restricted,
2027-01-15,Makarsankranti,Restricted,
2027-01-16,Feast of St. Joseph Vaz,Restricted,
2027-01-26,Republic Day,Public,
2027-02-19,Shivaji Jayanti,Restricted,
2027-02-20,Guru Ravi Das Birthday,Restricted,
2027-03-06,Mahashivratri,Special,
2027-03-10,Id-Ul-Fitr (Ramzan Id),Public,Subject to moon
2027-03-22,Holi (Dhulivandana),Public,
2027-03-25,Maundy Thursday,Restricted,
2027-03-26,Good Friday,Public,
2027-04-01,Yearly Closing of Accounts,Bank,
2027-04-07,Gudi Padava,Public,
2027-04-14,Dr. Babasaheb Ambedkar Birth Anniversary,Public,
2027-04-14,Vaisakhi / Vishu,Restricted,
2027-04-15,Ram Navami,Public,
2027-04-19,Mahavir Jayanti,Restricted,
2027-05-01,May Day,Public,
2027-05-17,Id-Ul-Zuha (Bakri Id),Public,Subject to moon
2027-05-20,Budha Purnima,Restricted,
2027-06-04,Feast of Sacred Heart of Jesus,Restricted,
2027-06-16,Muharam,Restricted,
2027-08-15,Independence Day,Public,
2027-08-15,Milad-Un-Nabi (Id-e-Milad),Special,Subject to moon
2027-08-17,Raksha Bandhan,Restricted,
2027-08-24,Janmashtami,Restricted,
2027-09-03,Hartalika,Restricted,
2027-09-04,Ganesh Chaturthi (1st Day),Public,
2027-09-05,Ganesh Chaturthi (2nd Day),Public,
2027-09-12,Onam,Restricted,
2027-10-02,Gandhi Jayanti,Public,
2027-10-09,Dussehra (Vijaya Dashmi),Public,
2027-10-29,Diwali (Deepavali),Public,
2027-10-30,Govardhan Puja,Restricted,
2027-10-31,Bhaubij,Restricted,
2027-11-02,All Souls Day,Restricted,
2027-11-14,Guru Nanak's Birthday,Restricted,
2027-11-24,Guru Teg Bahadur Martyrdom Day,Restricted,
2027-12-03,Feast of St. Francis Xavier,Public,
2027-12-08,Feast of Immaculate Conception of Mary,Restricted,
2027-12-19,Goa Liberation Day,Public,
2027-12-24,Christmas Eve,Restricted,
2027-12-25,Christmas Day,Public,
2027-12-31,New Year's Eve,Restricted,` },
];
