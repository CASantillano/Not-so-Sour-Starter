"""The starter profile: the structured context attached to every chat turn.

The options below are the single source of truth. The API serves them to the
frontend (so the form is rendered from this data), the request validator checks
against them, and the prompt builder turns the chosen values into readable text.
"""

from __future__ import annotations

from typing import Any

from pydantic import BaseModel, ConfigDict, model_validator

PROFILE_OPTIONS: dict[str, dict[str, Any]] = {
    "starter_age": {
        "label": "How old is your starter?",
        "options": [
            {"value": "d1_3", "label": "1-3 days"},
            {"value": "d4_7", "label": "4-7 days"},
            {"value": "w1_2", "label": "1-2 weeks"},
            {"value": "w2_4", "label": "2-4 weeks"},
            {"value": "m1_3", "label": "1-3 months"},
            {"value": "m3_plus", "label": "3+ months"},
        ],
    },
    "flour": {
        "label": "What flour do you feed it?",
        "options": [
            {"value": "white_ap", "label": "Unbleached all-purpose"},
            {"value": "bread", "label": "Bread flour"},
            {"value": "whole_wheat", "label": "Whole wheat"},
            {"value": "rye", "label": "Rye"},
            {"value": "mixed", "label": "Mix of white and whole grain"},
            {"value": "other", "label": "Something else"},
        ],
    },
    "feeding_schedule": {
        "label": "How often do you feed it?",
        "options": [
            {"value": "twice_daily", "label": "Twice a day"},
            {"value": "daily", "label": "Once a day"},
            {"value": "every_few_days", "label": "Every few days"},
            {"value": "weekly", "label": "About once a week"},
            {"value": "irregular", "label": "Irregularly / I forget"},
        ],
    },
    "feeding_ratio": {
        "label": "Feeding ratio (starter : flour : water, by weight)",
        "options": [
            {"value": "1_1_1", "label": "1:1:1"},
            {"value": "1_2_2", "label": "1:2:2"},
            {"value": "1_5_5", "label": "1:5:5"},
            {"value": "1_10_10", "label": "1:10:10"},
            {"value": "unsure", "label": "Not sure / I go by eye"},
        ],
    },
    "storage": {
        "label": "Where do you keep it?",
        "options": [
            {"value": "counter", "label": "On the counter"},
            {"value": "fridge", "label": "In the fridge"},
        ],
    },
    "room_temperature": {
        "label": "How warm is the room?",
        "options": [
            {"value": "cool", "label": "Cool (below 68°F / 20°C)"},
            {"value": "moderate", "label": "Moderate (68-74°F / 20-23°C)"},
            {"value": "warm", "label": "Warm (75-80°F / 24-27°C)"},
            {"value": "hot", "label": "Hot (above 80°F / 27°C)"},
            {"value": "unsure", "label": "Not sure"},
        ],
    },
    "water": {
        "label": "What water do you use?",
        "options": [
            {"value": "tap", "label": "Tap water"},
            {"value": "filtered", "label": "Filtered"},
            {"value": "bottled", "label": "Bottled"},
            {"value": "unsure", "label": "Not sure"},
        ],
    },
}

# What each field is called when written into the prompt.
_PROMPT_LABELS = {
    "starter_age": "Starter age",
    "flour": "Flour",
    "feeding_schedule": "Feeding schedule",
    "feeding_ratio": "Feeding ratio (starter:flour:water by weight)",
    "storage": "Storage",
    "room_temperature": "Room temperature",
    "water": "Water",
}

_VALUE_TO_LABEL = {
    field: {o["value"]: o["label"] for o in spec["options"]}
    for field, spec in PROFILE_OPTIONS.items()
}


class StarterProfile(BaseModel):
    """Every field is optional: users fill in what they know."""

    model_config = ConfigDict(extra="forbid")

    starter_age: str | None = None
    flour: str | None = None
    feeding_schedule: str | None = None
    feeding_ratio: str | None = None
    storage: str | None = None
    room_temperature: str | None = None
    water: str | None = None

    @model_validator(mode="after")
    def _values_must_be_known_options(self) -> "StarterProfile":
        for field, allowed in _VALUE_TO_LABEL.items():
            value = getattr(self, field)
            if value is not None and value not in allowed:
                raise ValueError(f"{field}: '{value}' is not one of {sorted(allowed)}")
        return self

    def describe(self) -> list[str]:
        """Human-readable 'Label: choice' lines for the fields the user filled in."""
        lines = []
        for field, label in _PROMPT_LABELS.items():
            value = getattr(self, field)
            if value is not None:
                lines.append(f"{label}: {_VALUE_TO_LABEL[field][value]}")
        return lines

    @property
    def is_empty(self) -> bool:
        return not self.describe()
