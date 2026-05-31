export const initialBookingState = {
  step: 1,
  ticketTypeId: '',
  quantity: 1,
  attendees: [],
};

export function eventReducer(state, action) {
  switch (action.type) {
    case 'SET_TICKET':
      return { ...state, ticketTypeId: action.payload.ticketTypeId, quantity: action.payload.quantity };
    case 'SET_ATTENDEES':
      return { ...state, attendees: action.payload };
    case 'NEXT':
      return { ...state, step: state.step + 1 };
    case 'BACK':
      return { ...state, step: state.step - 1 };
    default:
      return state;
  }
}
