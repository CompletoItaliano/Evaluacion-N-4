from rest_framework import serializers
from .models import Mesa, Reserva

class MesaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Mesa
        fields = '__all__'


class ReservaSerializer(serializers.ModelSerializer):
    mesa_info = MesaSerializer(source='mesa', read_only=True)
    
    class Meta:
        model = Reserva
        fields = [
            'id',
            'nombre',
            'telefono',
            'fecha_reserva',
            'hora',
            'cantidad_personas',
            'estado',
            'mesa',
            'mesa_info',
            'observacion',
            'fecha_creacion'
        ]
        read_only_fields = ['id', 'fecha_creacion']

    def validate_cantidad_personas(self, value):
        if value < 1 or value > 15:
            raise serializers.ValidationError(
                "La cantidad de personas debe estar entre 1 y 15."
            )
        return value

    def validate(self, data):
        mesa = data.get('mesa')
        cantidad = data.get('cantidad_personas')
        
        if mesa and cantidad:
            if cantidad > mesa.capacidad:
                raise serializers.ValidationError({
                    'cantidad_personas': f'La mesa {mesa.numero} solo tiene capacidad para {mesa.capacidad} personas.'
                })
        
        return data