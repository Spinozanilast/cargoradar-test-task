import React, { useState, useRef } from 'react';
import { Text, View, StyleSheet, TouchableOpacity, Modal } from 'react-native';
import Icon from '@react-native-vector-icons/entypo';
import { THEME, mainstyles } from '../theme';

const defaultData = [
  {value: 'Легковой',},
  {value: 'Микроавтобус',},
  {value: 'Грузовой',},
]

export const DropDownList = (props) => {
  const { value, setValue, error, placeholder = 'Тип авто *', data: propData, resetable, absolute } = props
  const data = propData
    ? propData.map(item => typeof item === 'string' ? {value: item} : item)
    : defaultData
  const [isShowList, setIsShowList] = useState(false)
  const triggerRef = useRef(null)
  const [triggerLayout, setTriggerLayout] = useState({ x: 0, y: 0, w: 0, h: 0 })

  const handleReset = () => {
    setValue(null)
  }

  const handleToggle = () => {
    if (isShowList) {
      setIsShowList(false)
      return
    }
    if (absolute) {
      triggerRef.current?.measureInWindow((x, y, w, h) => {
        setTriggerLayout({ x, y, w, h })
        setIsShowList(true)
      })
    } else {
      setIsShowList(true)
    }
  }

  const handleSelect = (item) => {
    setValue(item.value)
    setIsShowList(false)
  }

  const renderList = () =>
    data.map((item, index) => (
      <TouchableOpacity
        key={index + 'drl'}
        style={[styles.listItem, index === data.length - 1 ? { borderBottomWidth: 0 } : null]}
        onPress={() => handleSelect(item)}
      >
        <Text style={[mainstyles.text14R, { color: THEME.GREY900 }]}>{item.value}</Text>
      </TouchableOpacity>
    ))

  return (
    <>
      <View style={[styles.input, mainstyles.shadowG5r8, error ? { elevation: 8, shadowColor: '#D32030' } : null]}>
        <View ref={triggerRef} collapsable={false}>
          <TouchableOpacity style={[isShowList ? styles.active : styles.base]} onPress={handleToggle}>
            <View style={[mainstyles.rowalCjcSb]}>
              <View style={[mainstyles.rowalC, { flex: 1, marginRight: 8 }]}>
                {!value ? (
                  <Text style={[mainstyles.text14R, { color: THEME.GREY600 }]}>{placeholder}</Text>
                ) : (
                  <>
                    <Text style={[mainstyles.text14R, { color: THEME.GREY900, flex: 1 }]} numberOfLines={1}>{value}</Text>
                    {resetable ? (
                      <TouchableOpacity onPress={handleReset} style={styles.resetBtn} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
                        <Icon name="cross" size={16} color={THEME.GREY500} />
                      </TouchableOpacity>
                    ) : null}
                  </>
                )}
              </View>
              <Icon name={!isShowList ? 'chevron-down' : 'chevron-up'} size={26} color={THEME.GREY600} />
            </View>
          </TouchableOpacity>
        </View>
        {isShowList && !absolute ? (
          <View style={styles.listContainer}>
            {renderList()}
          </View>
        ) : null}
      </View>

      {isShowList && absolute ? (
        <Modal transparent visible={isShowList} animationType="fade" onRequestClose={() => setIsShowList(false)}>
          <TouchableOpacity style={styles.absoluteOverlay} activeOpacity={1} onPress={() => setIsShowList(false)}>
            <View style={[styles.absoluteListContainer, {
              position: 'absolute',
              top: triggerLayout.y + triggerLayout.h + 4,
              left: triggerLayout.x,
              width: triggerLayout.w,
            }]}>
              {renderList()}
            </View>
          </TouchableOpacity>
        </Modal>
      ) : null}
    </>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
  },
  input: {
    justifyContent: 'center',
    minHeight: 40,
    borderRadius: 30,
    paddingVertical: 7,
    paddingHorizontal: 15,
    backgroundColor: '#fff',
    elevation: 15,
  },
  base: {
  },
  active: {
  },
  listContainer: {
  },
  listItem: {
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: THEME.GREY300,
  },
  resetBtn: {
    marginLeft: 4,
    padding: 2,
  },
  absoluteOverlay: {
    flex: 1,
  },
  absoluteListContainer: {
    backgroundColor: '#fff',
    borderRadius: 12,
    elevation: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    paddingVertical: 4,
    paddingHorizontal: 4,
    maxHeight: 250,
  },
})