from rest_framework import status
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Mesa, Reserva
from .serializers import MesaSerializer, ReservaSerializer

@api_view(['GET', 'POST'])
def mesa_list(request):
    """
    Lista todas las mesas o crea una nueva mesa.
    """
    if request.method == 'GET':
        mesas = Mesa.objects.all()
        serializer = MesaSerializer(mesas, many=True)
        return Response(serializer.data)

    elif request.method == 'POST':
        serializer = MesaSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['GET', 'PUT', 'DELETE'])
def mesa_detail(request, pk):
    """
    Obtiene, actualiza o elimina una mesa específica.
    """
    try:
        mesa = Mesa.objects.get(pk=pk)
    except Mesa.DoesNotExist:
        return Response(
            {'error': 'Mesa no encontrada'},
            status=status.HTTP_404_NOT_FOUND
        )

    if request.method == 'GET':
        serializer = MesaSerializer(mesa)
        return Response(serializer.data)

    elif request.method == 'PUT':
        serializer = MesaSerializer(mesa, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    elif request.method == 'DELETE':
        mesa.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)



@api_view(['GET', 'POST'])
def reserva_list(request):
    """
    Lista todas las reservas ordenadas por fecha o crea una nueva reserva.
    """
    if request.method == 'GET':
        reservas = Reserva.objects.all().order_by('fecha_reserva', 'hora')
        serializer = ReservaSerializer(reservas, many=True)
        return Response(serializer.data)

    elif request.method == 'POST':
        serializer = ReservaSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['GET', 'PUT', 'DELETE'])
def reserva_detail(request, pk):
    """
    Obtiene, actualiza o elimina una reserva específica.
    """
    try:
        reserva = Reserva.objects.get(pk=pk)
    except Reserva.DoesNotExist:
        return Response(
            {'error': 'Reserva no encontrada'},
            status=status.HTTP_404_NOT_FOUND
        )

    if request.method == 'GET':
        serializer = ReservaSerializer(reserva)
        return Response(serializer.data)

    elif request.method == 'PUT':
        serializer = ReservaSerializer(reserva, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    elif request.method == 'DELETE':
        reserva.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)