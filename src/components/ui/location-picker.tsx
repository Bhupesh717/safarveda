"use client";

import { Building2, MapPin } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { CustomSelect, type SelectOption } from "@/components/ui/custom-select";
import {
  fetchCitiesClient,
  fetchStatesClient,
  type CityOption,
  type StateOption,
} from "@/lib/api/services";

interface LocationPickerProps {
  state: string;
  city: string;
  onStateChange: (name: string) => void;
  onCityChange: (name: string) => void;
  stateError?: string;
  cityError?: string;
}

const DEFAULT_COUNTRY_CODE = "IN";

const labelClasses =
  "block text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-soft mb-1.5 whitespace-nowrap";

let indiaStatesCache: StateOption[] | null = null;
const indiaCitiesCache = new Map<string, CityOption[]>();

export function LocationPicker({
  state,
  city,
  onStateChange,
  onCityChange,
  stateError,
  cityError,
}: LocationPickerProps) {
  const [states, setStates] = useState<StateOption[]>(indiaStatesCache ?? []);
  const [cities, setCities] = useState<CityOption[]>([]);
  const [loadingStates, setLoadingStates] = useState(!indiaStatesCache);
  const [loadingCities, setLoadingCities] = useState(false);

  // Load Indian states once and cache for the session
  useEffect(() => {
    if (indiaStatesCache) return;
    let active = true;
    fetchStatesClient(DEFAULT_COUNTRY_CODE)
      .then((list) => {
        indiaStatesCache = list;
        if (active) setStates(list);
      })
      .catch(() => {
        if (active) setStates([]);
      })
      .finally(() => {
        if (active) setLoadingStates(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const selectedState = useMemo(
    () => states.find((s) => s.name === state || s.code === state),
    [states, state]
  );

  // Load cities whenever the chosen Indian state changes
  useEffect(() => {
    const sCode = selectedState?.code;
    if (!sCode) return;

    let active = true;
    const cached = indiaCitiesCache.get(sCode);
    if (cached) {
      Promise.resolve().then(() => {
        if (active) setCities(cached);
      });
      return () => {
        active = false;
      };
    }

    Promise.resolve()
      .then(() => {
        if (active) setLoadingCities(true);
        return fetchCitiesClient(DEFAULT_COUNTRY_CODE, sCode);
      })
      .then((list) => {
        indiaCitiesCache.set(sCode, list);
        if (active) setCities(list);
      })
      .catch(() => {
        if (active) setCities([]);
      })
      .finally(() => {
        if (active) setLoadingCities(false);
      });

    return () => {
      active = false;
    };
  }, [selectedState?.code]);

  const stateOptions: SelectOption[] = useMemo(
    () => states.map((s) => ({ value: s.name, label: s.name })),
    [states]
  );

  const cityOptions: SelectOption[] = useMemo(
    () => cities.map((ct) => ({ value: ct.name, label: ct.name })),
    [cities]
  );

  const handleStateSelect = (val: string) => {
    onStateChange(val);
    onCityChange("");
    setCities([]);
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
      <div>
        <label htmlFor="loc-state" className={labelClasses}>
          State *
        </label>
        <CustomSelect
          id="loc-state"
          value={state}
          onChange={handleStateSelect}
          options={stateOptions}
          searchable
          searchPlaceholder="Search state (e.g. Rajasthan)..."
          placeholder="Select your state"
          loading={loadingStates}
          invalid={Boolean(stateError)}
          leadingIcon={<MapPin className="h-4 w-4" />}
        />
        {stateError && (
          <p role="alert" className="mt-1 text-xs text-red-700">
            {stateError}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="loc-city" className={labelClasses}>
          City *
        </label>
        <CustomSelect
          id="loc-city"
          value={city}
          onChange={onCityChange}
          options={cityOptions}
          searchable
          searchPlaceholder="Search city..."
          placeholder={
            !selectedState
              ? "Select state first"
              : cities.length === 0 && !loadingCities
              ? "No cities listed"
              : "Select your city"
          }
          disabled={!selectedState || (cities.length === 0 && !loadingCities)}
          loading={loadingCities}
          invalid={Boolean(cityError)}
          leadingIcon={<Building2 className="h-4 w-4" />}
        />
        {cityError && (
          <p role="alert" className="mt-1 text-xs text-red-700">
            {cityError}
          </p>
        )}
      </div>
    </div>
  );
}
