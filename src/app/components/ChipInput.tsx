'use client';

import { useState, useRef, useEffect, KeyboardEvent } from 'react';

interface ChipInputProps {
  value: string[];
  onChange: (chips: string[]) => void;
  placeholder?: string;
  suggestions?: string[];
  className?: string;
  disabled?: boolean;
}

export default function ChipInput({
  value = [],
  onChange,
  placeholder = 'Add ingredients...',
  suggestions = [],
  className = '',
  disabled = false,
}: ChipInputProps) {
  const [inputValue, setInputValue] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Common ingredients for suggestions
  const commonIngredients = [
    'Chicken', 'Beef', 'Pork', 'Fish', 'Shrimp',
    'Rice', 'Pasta', 'Potato', 'Tomato', 'Onion',
    'Garlic', 'Cheese', 'Eggs', 'Milk', 'Butter',
    'Flour', 'Sugar', 'Salt', 'Pepper', 'Olive Oil',
    'Carrot', 'Broccoli', 'Spinach', 'Mushroom', 'Bell Pepper'
  ];

  const filteredSuggestions = suggestions.length > 0 
    ? suggestions.filter(s => 
        s.toLowerCase().includes(inputValue.toLowerCase()) && 
        !value.map(v => v.toLowerCase()).includes(s.toLowerCase())
      )
    : commonIngredients.filter(s => 
        s.toLowerCase().includes(inputValue.toLowerCase()) && 
        !value.map(v => v.toLowerCase()).includes(s.toLowerCase())
      );

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
    setShowSuggestions(true);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if ((e.key === 'Enter' || e.key === ',') && inputValue.trim()) {
      e.preventDefault();
      addChip(inputValue.trim());
    } else if (e.key === 'Backspace' && !inputValue && value.length > 0) {
      removeChip(value.length - 1);
    }
  };

  const addChip = (chip: string) => {
    if (chip && !value.includes(chip)) {
      onChange([...value, chip]);
    }
    setInputValue('');
    setShowSuggestions(false);
  };

  const removeChip = (index: number) => {
    const newChips = [...value];
    newChips.splice(index, 1);
    onChange(newChips);
  };

  const handleSuggestionClick = (suggestion: string) => {
    addChip(suggestion);
    inputRef.current?.focus();
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div className={`relative ${className}`} ref={containerRef}>
      <div className="flex flex-wrap gap-2 items-center bg-white/10 backdrop-blur-md rounded-2xl p-2 min-h-12 border border-white/20 focus-within:ring-2 focus-within:ring-blue-400/50 transition-all duration-300">
        {value.map((chip, index) => (
          <div 
            key={index}
            className="flex items-center gap-1 bg-white/20 backdrop-blur-sm text-white text-sm px-3 py-1.5 rounded-full border border-white/30 hover:bg-white/30 transition-colors duration-200"
          >
            {chip}
            <button
              type="button"
              onClick={() => removeChip(index)}
              className="ml-1 text-white/70 hover:text-white focus:outline-none"
              disabled={disabled}
            >
              &times;
            </button>
          </div>
        ))}
        <input
          ref={inputRef}
          type="text"
          value={inputValue}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          onFocus={() => setShowSuggestions(true)}
          placeholder={value.length === 0 ? placeholder : ''}
          className="flex-1 bg-transparent border-none outline-none text-white placeholder-gray-300 text-sm sm:text-base min-w-[100px] px-2 py-1"
          disabled={disabled}
        />
      </div>

      {showSuggestions && inputValue && filteredSuggestions.length > 0 && (
        <div className="absolute z-50 mt-1 w-full bg-gray-800/95 backdrop-blur-lg rounded-xl shadow-2xl border border-white/10 overflow-hidden">
          <ul className="py-1 max-h-60 overflow-auto">
            {filteredSuggestions.map((suggestion, index) => (
              <li
                key={index}
                className="px-4 py-2.5 text-white hover:bg-white/10 cursor-pointer transition-colors duration-150 flex items-center group"
                onClick={() => handleSuggestionClick(suggestion)}
              >
                <span className="text-blue-300 group-hover:text-blue-200 mr-3 transition-colors">+</span>
                <span className="text-white group-hover:text-blue-100 transition-colors">{suggestion}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
