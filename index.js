const userProfile = {
  firstName: 'John',
  lastName: 'Doe',
  lastUpdated: new Date(2024, 5, 3),
}

function replacer(key, value) {
  if (key === '') {
    return {
      ...value,
      lastUpdated: value.lastUpdated.getTime(),
    }
  }
  return value
}

function reviver(key, value) {
  if (key === 'lastUpdated' && value) {
    return new Date(value)
  }

  return value
}

const json = JSON.stringify(userProfile, replacer)
const object = JSON.parse(json, reviver)
