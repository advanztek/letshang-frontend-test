export const defaultData = {
  bg: '',
  flyer: '',
  date_time: '',
  location: '',
  unit_cost: '',
  description: '',
  capacity: 1,
} as const;

export function dataReducer(state: any, action: any) {
  switch (action.type) {
    case 'SET_FLYER':
      return { ...state, flyer: action.payload };
    case 'SET_BG':
      return { ...state, bg: action.payload };
    default:
      return state;
  }
}
