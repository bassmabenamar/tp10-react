const initialStateP={
   products: [],
  filteredProducts: [],
  loading: false,
  error: null,
  selectedCategory: "all",
  maxPrice: 0,
};

export const productReducer=(state = initialStateP, action) =>{
  switch (action.type) {
    case "SET_PRODUCTS":
      return {
        ...state,
        products: action.payload,
        filteredProducts: action.payload,
        loading: false,
      };
      
    case "ADD_PRODUCT":
      return {
        ...state,
        products: [...state.products, action.payload],
        filteredProducts: [...state.filteredProducts, action.payload],
      };

    case "SET_LOADING":
      return {
        ...state,
        loading: true,
      };

    case "SET_ERROR":
      return {
        ...state,
        error: action.payload,
        loading: false,
      };

    case "FILTER_BY_CATEGORY":
      return {
        ...state,
        selectedCategory: action.payload,
        filteredProducts:
          action.payload === "all"
            ? state.products
            : state.products.filter(
                (p) => p.category === action.payload
              ),
      };

    case "FILTER_BY_MAX_PRICE":
      return {
        ...state,
        maxPrice: action.payload,
        filteredProducts: state.products.filter(
          (p) => p.price <= action.payload
        ),
      };

    default:
      return state;
  }
}


const initialStateC = {
  items: [], 
};

export const cartReducer = (state = initialStateC, action) => {
  switch (action.type) {

    case "ADD_TO_CART": {
      const existing = state.items.find(
        (item) => item.id === action.payload.id
      );

      if (existing) {
        return {
          ...state,
          items: state.items.map((item) =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        };
      }
      return {
        ...state,
        items: [...state.items, { ...action.payload, quantity: 1 }],
      };
    }

    case "INCREASE_QTY":
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === action.payload
            ? { ...item, quantity: item.quantity + 1 }
            : item
        ),
      };

    case "DECREASE_QTY":
      return {
        ...state,
        items: state.items
          .map((item) =>
            item.id === action.payload
              ? { ...item, quantity: item.quantity - 1 }
              : item
          )
          .filter((item) => item.quantity > 0), // remove if 0
      };

    case "REMOVE_FROM_CART":
      return {
        ...state,
        items: state.items.filter(
          (item) => item.id !== action.payload
        ),
      };

    case "CLEAR_CART":
      return { ...state, items: [] };

    default:
      return state;
  }
};


const initialStateA={
  isAuthenticated: false,
  user: null,
  users: [],
};

export const authReducer=(state=initialStateA,action)=>{
  switch(action.type){
    case "REGISTER":
      return {
        ...state,
        users: [...state.users, action.payload],
      };

    case "LOGIN":
      return {
        ...state,
        isAuthenticated: true,
        user: action.payload,
      };

    case "LOGOUT":
      return {
        ...state,
        isAuthenticated: false,
        user: null,
      };

    default:
      return state;
  }
}
