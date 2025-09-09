import React, {createContext, useContext, useReducer, useEffect, ReactNode} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface Settings {
  temperatureUnit: 'celsius' | 'fahrenheit';
  locationEnabled: boolean;
  newsFiltering: boolean;
  autoRefresh: boolean;
  refreshInterval: number; // in minutes
  newsCategories: string[];
  theme: 'light' | 'dark';
}

interface SettingsState {
  settings: Settings;
  loading: boolean;
  error: string | null;
}

type SettingsAction =
  | {type: 'SET_LOADING'; payload: boolean}
  | {type: 'SET_SETTINGS'; payload: Settings}
  | {type: 'UPDATE_SETTING'; payload: {key: keyof Settings; value: any}}
  | {type: 'SET_ERROR'; payload: string}
  | {type: 'CLEAR_ERROR'};

const initialState: SettingsState = {
  settings: {
    temperatureUnit: 'celsius',
    locationEnabled: true,
    newsFiltering: true,
    autoRefresh: false,
    refreshInterval: 15,
    newsCategories: ['general', 'technology', 'business', 'health'],
    theme: 'light',
  },
  loading: false,
  error: null,
};

const settingsReducer = (state: SettingsState, action: SettingsAction): SettingsState => {
  switch (action.type) {
    case 'SET_LOADING':
      return {...state, loading: action.payload};
    case 'SET_SETTINGS':
      return {...state, settings: action.payload, error: null};
    case 'UPDATE_SETTING':
      return {
        ...state,
        settings: {
          ...state.settings,
          [action.payload.key]: action.payload.value,
        },
      };
    case 'SET_ERROR':
      return {...state, error: action.payload, loading: false};
    case 'CLEAR_ERROR':
      return {...state, error: null};
    default:
      return state;
  }
};

interface SettingsContextType {
  settings: Settings;
  loading: boolean;
  error: string | null;
  updateSetting: (key: keyof Settings, value: any) => Promise<void>;
  loadSettings: () => Promise<void>;
  resetSettings: () => Promise<void>;
  clearError: () => void;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

interface SettingsProviderProps {
  children: ReactNode;
}

const STORAGE_KEY = '@WeatherWise:settings';

export const SettingsProvider: React.FC<SettingsProviderProps> = ({children}) => {
  const [state, dispatch] = useReducer(settingsReducer, initialState);

  const loadSettings = async () => {
    try {
      dispatch({type: 'SET_LOADING', payload: true});
      const storedSettings = await AsyncStorage.getItem(STORAGE_KEY);
      
      if (storedSettings) {
        const parsedSettings = JSON.parse(storedSettings);
        dispatch({type: 'SET_SETTINGS', payload: parsedSettings});
      } else {
        // Save default settings
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(initialState.settings));
        dispatch({type: 'SET_SETTINGS', payload: initialState.settings});
      }
    } catch (error) {
      dispatch({type: 'SET_ERROR', payload: 'Failed to load settings'});
    } finally {
      dispatch({type: 'SET_LOADING', payload: false});
    }
  };

  const updateSetting = async (key: keyof Settings, value: any) => {
    try {
      dispatch({type: 'UPDATE_SETTING', payload: {key, value}});
      
      const updatedSettings = {
        ...state.settings,
        [key]: value,
      };
      
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedSettings));
    } catch (error) {
      dispatch({type: 'SET_ERROR', payload: 'Failed to save settings'});
    }
  };

  const resetSettings = async () => {
    try {
      dispatch({type: 'SET_LOADING', payload: true});
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(initialState.settings));
      dispatch({type: 'SET_SETTINGS', payload: initialState.settings});
    } catch (error) {
      dispatch({type: 'SET_ERROR', payload: 'Failed to reset settings'});
    } finally {
      dispatch({type: 'SET_LOADING', payload: false});
    }
  };

  const clearError = () => {
    dispatch({type: 'CLEAR_ERROR'});
  };

  useEffect(() => {
    loadSettings();
  }, []);

  const value: SettingsContextType = {
    settings: state.settings,
    loading: state.loading,
    error: state.error,
    updateSetting,
    loadSettings,
    resetSettings,
    clearError,
  };

  return (
    <SettingsContext.Provider value={value}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = (): SettingsContextType => {
  const context = useContext(SettingsContext);
  if (context === undefined) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
};
